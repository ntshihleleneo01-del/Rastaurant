require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

// Firebase Admin initialization is optional for local testing. If you want to
// disable Firebase and Firestore (so the server starts without service account),
// set DISABLE_FIREBASE=true in the environment. Otherwise, provide a valid
// FIREBASE_SERVICE_ACCOUNT or serviceAccountKey.json.
let admin = null;
let db = null;
if (process.env.DISABLE_FIREBASE === 'true') {
  console.log('Firebase initialization skipped (DISABLE_FIREBASE=true)');
} else {
  try {
    // require firebase-admin lazily so missing module won't crash other features
    admin = require('firebase-admin');
    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
      admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
      db = admin.firestore();
    } else if (fs.existsSync(path.join(__dirname, 'serviceAccountKey.json'))) {
      const serviceAccount = require('./serviceAccountKey.json');
      admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
      db = admin.firestore();
    } else {
      console.warn('Firebase service account not found. Firestore features will be disabled.');
    }
  } catch (err) {
    console.warn('Firebase Admin init failed, Firestore disabled:', err && err.message ? err.message : err);
    db = null;
  }
}

const app = express();
app.use(cors());
app.use(express.json());

// Simple test endpoint to verify the server is reachable
app.get('/api/external/test', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString(), msg: 'server test endpoint' });
});

// Basic health
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Reviews CRUD
app.get('/api/reviews', async (req, res) => {
  try {
    if (!db) throw new Error('Firestore not initialized');
    const snapshot = await db.collection('reviews').orderBy('createdAt', 'desc').get();
    const results = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/reviews', async (req, res) => {
  try {
    if (!db) throw new Error('Firestore not initialized');
    const data = req.body;
    data.createdAt = admin.firestore.FieldValue.serverTimestamp();
    const ref = await db.collection('reviews').add(data);
    const doc = await ref.get();
    res.status(201).json({ id: ref.id, ...doc.data() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/reviews/:id', async (req, res) => {
  try {
    if (!db) throw new Error('Firestore not initialized');
    const id = req.params.id;
    const data = req.body;
    await db.collection('reviews').doc(id).update(data);
    const doc = await db.collection('reviews').doc(id).get();
    res.json({ id: doc.id, ...doc.data() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/reviews/:id', async (req, res) => {
  try {
    if (!db) throw new Error('Firestore not initialized');
    const id = req.params.id;
    await db.collection('reviews').doc(id).delete();
    res.json({ id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ...existing code...

// Restaurant search endpoint using Geoapify Places API (supports full Geoapify URL via ?url=... or builds a request using GEOAPIFY_KEY)
app.get('/api/external/geoapify', async (req, res) => {
  try {
    // If caller provides a full Geoapify URL (e.g. https://api.geoapify.com/v2/places?....), use it directly
    if (req.query.url) {
      const url = req.query.url;
      if (!url.startsWith('https://api.geoapify.com/v2/places')) {
        return res.status(400).json({ error: 'Only Geoapify Places endpoints are allowed in url parameter' });
      }
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch from Geoapify using provided url');
      const data = await response.json();
      const formatted = (data.features || []).map(f => ({
        id: f.properties.place_id || f.properties.xid || f.properties.osm_id || f.properties.name,
        name: f.properties.name || '(no name)',
        address: [f.properties.housenumber, f.properties.street, f.properties.city].filter(Boolean).join(', ') || f.properties.formatted || null,
        website: f.properties.website || null,
        lat: f.geometry?.coordinates?.[1] || null,
        lon: f.geometry?.coordinates?.[0] || null,
        categories: f.properties?.categories || null,
        source: 'Geoapify'
      }));
      return res.json({ count: formatted.length, data: formatted });
    }

    // Otherwise build a Geoapify request using term + location (text search)
    const { term = 'restaurant', location, limit = 20 } = req.query;
    if (!location) return res.status(400).json({ error: 'location is required (e.g., "New York, NY" or "lat,lon" )' });

    // If location looks like lat,lon, use 'filter=circle:lon,lat,radius' pattern instead of text
    let url;
    const latlonMatch = location.match(/^\s*([+-]?\d+\.?\d*)\s*,\s*([+-]?\d+\.?\d*)\s*$/);
    if (latlonMatch) {
      const lat = latlonMatch[1];
      const lon = latlonMatch[2];
      const radius = req.query.radius || 1000; // meters
      url = `https://api.geoapify.com/v2/places?categories=food.restaurant&filter=circle:${lon},${lat},${radius}&limit=${limit}&apiKey=${process.env.GEOAPIFY_KEY}`;
    } else {
      // text search like 'pizza in New York'
  // Use categories and text search with location bias
  url = `https://api.geoapify.com/v2/places?categories=catering.restaurant&text=${encodeURIComponent(term)}&bias=proximity:${encodeURIComponent(location)}&limit=${limit}&apiKey=${process.env.GEOAPIFY_KEY}`;
    }

    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch from Geoapify');
    const data = await response.json();

    const formatted = (data.features || []).map(f => ({
      id: f.properties.place_id || f.properties.xid || f.properties.osm_id || f.properties.name,
      name: f.properties.name || '(no name)',
      address: [f.properties.housenumber, f.properties.street, f.properties.city].filter(Boolean).join(', ') || f.properties.formatted || null,
      website: f.properties.website || null,
      lat: f.geometry?.coordinates?.[1] || null,
      lon: f.geometry?.coordinates?.[0] || null,
      categories: f.properties?.categories || null,
      distance: f.properties?.distance || null,
      source: 'Geoapify'
    }));

    res.json({ count: formatted.length, data: formatted });
  } catch (err) {
    console.error('Geoapify Error:', err);
    res.status(500).json({ error: 'Failed to fetch Geoapify places' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
