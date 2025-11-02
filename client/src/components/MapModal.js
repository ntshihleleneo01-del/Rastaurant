import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '12px',
  marginTop: '1rem'
};

const MapModal = ({ isOpen, onClose, location, name }) => {
  if (!isOpen) return null;

  // Default to Maseru, Lesotho if no coordinates are provided
  const center = location || { lat: -29.3100, lng: 27.4800 };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="map-modal" onClick={e => e.stopPropagation()}>
        <div className="map-header">
          <h3>{name} - Location</h3>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>
        <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY'}>
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={15}
          >
            <Marker position={center} />
          </GoogleMap>
        </LoadScript>
        <div className="map-actions">
          <a 
            href={`https://www.google.com/maps/dir/?api=1&destination=${center.lat},${center.lng}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="directions-button"
          >
            Get Directions
          </a>
        </div>
      </div>
    </div>
  );
};

export default MapModal;
