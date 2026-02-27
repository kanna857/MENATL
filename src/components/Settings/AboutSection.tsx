
import React from 'react';
import { Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const AboutSection = () => {
  const { toast } = useToast();

  const openTermsOfService = () => {
    window.open('https://example.com/terms', '_blank');
    toast({
      title: "Terms of Service",
      description: "Opening Terms of Service in a new tab."
    });
  };

  const openPrivacyPolicy = () => {
    window.open('https://example.com/privacy', '_blank');
    toast({
      title: "Privacy Policy",
      description: "Opening Privacy Policy in a new tab."
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Info className="h-5 w-5" />
          About
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-muted-foreground">
          <p>Aura Mood Whisperer v1.0.0</p>
          <p>Your mental health companion</p>
        </div>
        <Button variant="outline" onClick={openTermsOfService}>Terms of Service</Button>
        <Button variant="outline" onClick={openPrivacyPolicy}>Privacy Policy</Button>
      </CardContent>
    </Card>
  );
};

export default AboutSection;
