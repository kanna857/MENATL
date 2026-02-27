
import { useState } from 'react';

export type LocationStatus = 'requesting' | 'granted' | 'denied' | 'unavailable';

interface UseGeolocationReturn {
  userLocation: { lat: number; lng: number } | null;
  locationStatus: LocationStatus;
  locationMessage: string;
  requestLocation: () => Promise<{ lat: number; lng: number } | null>;
}

export const useGeolocation = (): UseGeolocationReturn => {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState<LocationStatus>('requesting');
  const [locationMessage, setLocationMessage] = useState('');

  const requestLocation = (): Promise<{ lat: number; lng: number } | null> => {
    return new Promise((resolve) => {
      setLocationStatus('requesting');
      setLocationMessage('Getting your location to find nearby hospitals...');
      
      if (!navigator.geolocation) {
        console.log('Geolocation not supported');
        setLocationStatus('unavailable');
        setLocationMessage('Geolocation is not supported by this browser.');
        resolve(null);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log('GPS location obtained:', { latitude, longitude });
          
          const location = { lat: latitude, lng: longitude };
          setUserLocation(location);
          setLocationStatus('granted');
          setLocationMessage(`Location found. Searching for real hospitals near you...`);
          resolve(location);
        },
        (error) => {
          console.log('Location access error:', error);
          setLocationStatus('denied');
          
          let message = '';
          switch(error.code) {
            case error.PERMISSION_DENIED:
              message = 'Location access denied. Please enable location services for accurate results.';
              break;
            case error.POSITION_UNAVAILABLE:
              message = 'Location information unavailable. Please check your GPS settings.';
              break;
            case error.TIMEOUT:
              message = 'Location request timed out. Please try again.';
              break;
            default:
              message = 'Unable to get location. Please enable location services.';
              break;
          }
          setLocationMessage(message);
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 60000
        }
      );
    });
  };

  return {
    userLocation,
    locationStatus,
    locationMessage,
    requestLocation
  };
};
