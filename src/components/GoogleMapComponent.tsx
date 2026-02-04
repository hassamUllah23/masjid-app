import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

interface GoogleMapComponentProps {
  location?: { lat: number; lng: number };
  onLocationChange?: (location: { lat: number; lng: number }) => void;
  isEditable?: boolean;
  height?: string;
}

const defaultCenter = { lat: 30.3753, lng: 69.3451 }; // Default center of Pakistan

const GoogleMapComponent: React.FC<GoogleMapComponentProps> = ({
  location,
  onLocationChange,
  isEditable = false,
  height = '400px'
}) => {
  const mapStyles = {
    height: height,
    width: '100%'
  };

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (isEditable && onLocationChange && event.latLng) {
      onLocationChange({
        lat: event.latLng.lat(),
        lng: event.latLng.lng()
      });
    }
  };

  return (
    <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''}>
      <GoogleMap
        mapContainerStyle={mapStyles}
        zoom={13}
        center={location || defaultCenter}
        onClick={handleMapClick}
      >
        {location && <Marker position={location} />}
      </GoogleMap>
    </LoadScript>
  );
};

export default GoogleMapComponent;