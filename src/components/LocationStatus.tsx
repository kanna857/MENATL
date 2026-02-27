
import React from 'react';
import { MapPin, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface LocationStatusProps {
  locationStatus: 'requesting' | 'granted' | 'denied' | 'unavailable';
  locationMessage: string;
}

const LocationStatus = ({ locationStatus, locationMessage }: LocationStatusProps) => {
  const getStatusIcon = () => {
    switch (locationStatus) {
      case 'requesting':
        return <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />;
      case 'granted':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'denied':
      case 'unavailable':
        return <AlertCircle className="h-5 w-5 text-amber-600" />;
      default:
        return <MapPin className="h-5 w-5 text-blue-600" />;
    }
  };

  const getStatusColor = () => {
    switch (locationStatus) {
      case 'granted':
        return 'border-green-200 bg-green-50';
      case 'denied':
      case 'unavailable':
        return 'border-amber-200 bg-amber-50';
      default:
        return 'border-blue-200 bg-blue-50';
    }
  };

  const getTextColor = () => {
    switch (locationStatus) {
      case 'granted':
        return 'text-green-800';
      case 'denied':
      case 'unavailable':
        return 'text-amber-800';
      default:
        return 'text-blue-800';
    }
  };

  return (
    <Card className={getStatusColor()}>
      <CardContent className="p-4">
        <div className="flex items-start gap-2">
          {getStatusIcon()}
          <div className="flex-1">
            <h3 className={`font-semibold ${getTextColor()}`}>
              {locationStatus === 'requesting' && 'Getting Location...'}
              {locationStatus === 'granted' && 'Location Found'}
              {locationStatus === 'denied' && 'Location Access Denied'}
              {locationStatus === 'unavailable' && 'Location Unavailable'}
            </h3>
            <p className={`text-sm mt-1 ${getTextColor().replace('800', '700')}`}>
              {locationMessage}
            </p>
            {locationStatus === 'denied' && (
              <div className="mt-2 p-2 bg-amber-100 rounded text-xs text-amber-800">
                <strong>Tip:</strong> Enable location access in your browser settings to find hospitals near your actual location.
              </div>
            )}
            {locationStatus === 'granted' && (
              <div className="mt-2 p-2 bg-green-100 rounded text-xs text-green-800">
                <strong>✓</strong> Using your GPS coordinates to find nearby hospitals.
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LocationStatus;
