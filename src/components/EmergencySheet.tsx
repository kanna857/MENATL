
import React from 'react';
import { Phone } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import EmergencyNumbers from './EmergencyNumbers';
import LocationStatus from './LocationStatus';
import HospitalsList from './HospitalsList';

interface Hospital {
  id: string;
  name: string;
  address: string;
  distance: string;
  phone: string;
  type: string;
}

interface EmergencySheetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  isLoading: boolean;
  hospitals: Hospital[];
  userLocation: { lat: number; lng: number } | null;
  locationStatus: 'requesting' | 'granted' | 'denied' | 'unavailable';
  locationMessage: string;
}

const EmergencySheet = ({
  isOpen,
  onOpenChange,
  isLoading,
  hospitals,
  userLocation,
  locationStatus,
  locationMessage
}: EmergencySheetProps) => {
  console.log('EmergencySheet props for India:', { isOpen, isLoading, hospitals: hospitals.length, locationStatus });

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[80vh]">
        <SheetHeader className="text-left">
          <SheetTitle className="text-red-600 flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Emergency - Nearby Hospitals
          </SheetTitle>
          <SheetDescription>
            Finding the closest hospitals and emergency centers near you in India
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          <EmergencyNumbers />
          
          <LocationStatus 
            locationStatus={locationStatus}
            locationMessage={locationMessage}
          />

          {/* Loading State */}
          {isLoading && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto mb-4"></div>
              <p className="text-muted-foreground">Finding nearby hospitals...</p>
            </div>
          )}

          <HospitalsList 
            hospitals={hospitals}
            userLocation={userLocation}
            isLoading={isLoading}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default EmergencySheet;
