
import React from 'react';
import HospitalCard from './HospitalCard';

interface Hospital {
  id: string;
  name: string;
  address: string;
  distance: string;
  phone: string;
  type: string;
}

interface HospitalsListProps {
  hospitals: Hospital[];
  userLocation: { lat: number; lng: number } | null;
  isLoading: boolean;
}

const HospitalsList = ({ hospitals, userLocation, isLoading }: HospitalsListProps) => {
  if (isLoading || hospitals.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {hospitals.map((hospital) => (
        <HospitalCard
          key={hospital.id}
          hospital={hospital}
          userLocation={userLocation}
        />
      ))}
    </div>
  );
};

export default HospitalsList;
