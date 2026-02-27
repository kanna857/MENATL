
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MapPin, Key } from 'lucide-react';

interface GoogleMapsKeyInputProps {
  onApiKeySubmit: (apiKey: string) => void;
}

const GoogleMapsKeyInput = ({ onApiKeySubmit }: GoogleMapsKeyInputProps) => {
  const [apiKey, setApiKey] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      localStorage.setItem('google_maps_api_key', apiKey.trim());
      onApiKeySubmit(apiKey.trim());
    }
  };

  return (
    <Card className="border-amber-200 bg-amber-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-amber-800">
          <Key className="h-5 w-5" />
          Google Maps API Required
        </CardTitle>
        <CardDescription className="text-amber-700">
          To show real hospital data from Google Maps, please enter your Google Maps API key.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Enter your Google Maps API key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="bg-white"
          />
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={!apiKey.trim()}>
              <MapPin className="h-4 w-4 mr-1" />
              Use Google Maps
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              size="sm"
              onClick={() => onApiKeySubmit('')}
            >
              Skip (Use Mock Data)
            </Button>
          </div>
          <p className="text-xs text-amber-700">
            Get your API key from{' '}
            <a 
              href="https://console.cloud.google.com/apis/credentials" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline"
            >
              Google Cloud Console
            </a>
            {' '}and enable the Places API.
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default GoogleMapsKeyInput;
