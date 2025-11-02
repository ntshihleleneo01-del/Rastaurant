# Movie / Restaurant Review Platform

This repository contains a starter scaffold for a Movie/Restaurant Review Platform.

Stack
- Frontend: React, Bootstrap
- Backend: Node.js (Express)
- Database: Firebase / Firestore (accessed from server via Firebase Admin SDK)

What I scaffolded
- `client/` — React app starter files
- `server/` — Express API that talks to Firestore (requires service account)
- `README.md` — this file

Getting started (quick)
1. Install dependencies in both folders:
   - Open a terminal at the project root

   ```powershell
   cd client; npm install; cd ..\server; npm install
   ```

2. Create a Firebase project and a service account JSON for server access. Place it at `server/serviceAccountKey.json` or set the `FIREBASE_SERVICE_ACCOUNT` env var to the JSON string.

3. Create a `.env` in `client/` with Firebase client config keys (REACT_APP_*), and in `server/` set `OMDB_API_KEY` and any other keys required.

4. Start the server and client:

   ```powershell
   # In two terminals
   cd server; npm run dev
   cd client; npm start
   ```

Notes
- External APIs (OMDB, Yelp) require API keys — see server/.env.example
- This is a starter scaffold. Next steps: implement authentication, wire up Firebase auth (client), update the UI and routes, and add tests.
"# Rastaurant" 
