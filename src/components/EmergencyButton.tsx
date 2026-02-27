
import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import EmergencySheet from './EmergencySheet';
import GoogleMapsKeyInput from './GoogleMapsKeyInput';
import { useGeolocation } from '../hooks/useGeolocation';
import { searchNearbyHospitals, type Hospital } from '../services/hospitalService';

const EmergencyButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  
  const { userLocation, locationStatus, locationMessage, requestLocation } = useGeolocation();

  const handleApiKeySubmit = async (apiKey: string) => {
    setShowApiKeyInput(false);
    if (apiKey) {
      // API key is already stored in localStorage by GoogleMapsKeyInput
      console.log('Google Maps API key provided, searching for real hospitals');
    } else {
      console.log('Skipping Google Maps, using mock data');
    }
    await findNearbyHospitals();
  };

  const findNearbyHospitals = async () => {
    console.log('Finding nearby hospitals...');
    setIsLoading(true);
    
    try {
      const location = await requestLocation();
      if (location) {
        const nearbyHospitals = await searchNearbyHospitals(location.lat, location.lng);
        setHospitals(nearbyHospitals);
        console.log(`Found ${nearbyHospitals.length} hospitals near location`);
      }
    } catch (error) {
      console.error('Error finding hospitals:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmergencyClick = () => {
    console.log('Emergency button clicked - finding nearby hospitals with Google Maps');
    setIsOpen(true);
    
    // Check if we need to ask for API key
    const hasApiKey = localStorage.getItem('google_maps_api_key');
    if (!hasApiKey) {
      setShowApiKeyInput(true);
    } else {
      findNearbyHospitals();
    }
  };

  return (
    <>
      <Button
        onClick={handleEmergencyClick}
        className="fixed bottom-24 right-4 h-14 w-14 rounded-full bg-red-600 hover:bg-red-700 shadow-lg z-40 animate-pulse"
        size="icon"
      >
        <Phone className="h-6 w-6 text-white" />
      </Button>

      <EmergencySheet
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        isLoading={isLoading}
        hospitals={hospitals}
        userLocation={userLocation}
        locationStatus={locationStatus}
        locationMessage={locationMessage}
      />

      {showApiKeyInput && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="max-w-md w-full">
            <GoogleMapsKeyInput onApiKeySubmit={handleApiKeySubmit} />
          </div>
        </div>
      )}
    </>
  );
};

export default EmergencyButton;
