
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const EmergencyNumbers = () => {
  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  return (
    <Card className="border-red-200 bg-red-50">
      <CardContent className="p-4">
        <h3 className="font-semibold text-red-800 mb-2">Emergency Numbers (India)</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={() => handleCall('112')}
            className="bg-red-600 hover:bg-red-700"
            size="sm"
          >
            Emergency 112
          </Button>
          <Button
            onClick={() => handleCall('102')}
            variant="outline"
            className="border-red-600 text-red-600"
            size="sm"
          >
            Ambulance 102
          </Button>
          <Button
            onClick={() => handleCall('101')}
            variant="outline"
            className="border-red-600 text-red-600"
            size="sm"
          >
            Fire 101
          </Button>
          <Button
            onClick={() => handleCall('100')}
            variant="outline"
            className="border-red-600 text-red-600"
            size="sm"
          >
            Police 100
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmergencyNumbers;
