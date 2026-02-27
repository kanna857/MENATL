
import React from 'react';
import { Phone, MapPin, Navigation, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Hospital {
  id: string;
  name: string;
  address: string;
  distance: string;
  phone: string;
  type: string;
  lat?: number;
  lng?: number;
  rating?: number;
  isOpen?: boolean;
}

interface HospitalCardProps {
  hospital: Hospital;
  userLocation: { lat: number; lng: number } | null;
}

const HospitalCard = ({ hospital, userLocation }: HospitalCardProps) => {
  const handleDirections = (hospital: Hospital) => {
    let url = '';
    
    if (userLocation && hospital.lat && hospital.lng) {
      url = `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${hospital.lat},${hospital.lng}`;
    } else {
      const query = encodeURIComponent(hospital.address);
      if (userLocation) {
        url = `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${query}`;
      } else {
        url = `https://www.google.com/maps/search/${query}`;
      }
    }
    
    window.open(url, '_blank');
  };

  const handleCall = (phone: string) => {
    if (phone !== 'Phone not available') {
      window.location.href = `tel:${phone}`;
    }
  };

  const getDistanceColor = (distance: string) => {
    const dist = parseFloat(distance);
    if (dist <= 2) return 'text-green-600';
    if (dist <= 5) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getEstimatedTime = (distance: string) => {
    const dist = parseFloat(distance);
    const estimatedMinutes = Math.round(dist * 3);
    return `~${estimatedMinutes} min`;
  };

  return (
    <Card className="border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{hospital.name}</h3>
            <div className="flex items-center gap-2 mb-2">
              <Badge 
                variant={hospital.type === 'Emergency Hospital' ? 'destructive' : 'outline'} 
                className="text-xs"
              >
                {hospital.type}
              </Badge>
              {hospital.rating && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span>{hospital.rating.toFixed(1)}</span>
                </div>
              )}
              {hospital.isOpen !== undefined && (
                <Badge 
                  variant={hospital.isOpen ? 'default' : 'secondary'}
                  className="text-xs"
                >
                  {hospital.isOpen ? 'Open' : 'Closed'}
                </Badge>
              )}
            </div>
          </div>
          <div className="text-right">
            <Badge variant="outline" className={`${getDistanceColor(hospital.distance)} font-semibold`}>
              {hospital.distance}
            </Badge>
            <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {getEstimatedTime(hospital.distance)}
            </div>
          </div>
        </div>
        
        <p className="text-muted-foreground mb-3 flex items-start gap-1 text-sm">
          <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
          <span>{hospital.address}</span>
        </p>
        
        <div className="flex gap-2">
          <Button
            onClick={() => handleCall(hospital.phone)}
            size="sm"
            className="flex items-center gap-1 bg-green-600 hover:bg-green-700"
            disabled={hospital.phone === 'Phone not available'}
          >
            <Phone className="h-4 w-4" />
            {hospital.phone === 'Phone not available' ? 'No Phone' : 'Call Now'}
          </Button>
          <Button
            onClick={() => handleDirections(hospital)}
            variant="outline"
            size="sm"
            className="flex items-center gap-1"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default HospitalCard;
