
import React from 'react';
import { Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

interface PrivacySettingsState {
  dataSharing: boolean;
  analytics: boolean;
}

interface PrivacySettingsProps {
  privacy: PrivacySettingsState;
  setPrivacy: React.Dispatch<React.SetStateAction<PrivacySettingsState>>;
}

const PrivacySettings = ({ privacy, setPrivacy }: PrivacySettingsProps) => {
  const { toast } = useToast();

  const handlePrivacyChange = (key: keyof PrivacySettingsState) => {
    setPrivacy(prev => {
      const newValue = !prev[key];
      toast({
        title: `${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} ${newValue ? 'Enabled' : 'Disabled'}`,
        description: `${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} has been ${newValue ? 'enabled' : 'disabled'}.`
      });
      return { ...prev, [key]: newValue };
    });
  };

  const clearSavedData = () => {
    localStorage.removeItem('userProfile');
    localStorage.removeItem('notificationSettings');
    localStorage.removeItem('privacySettings');
    localStorage.removeItem('appearanceSettings');
    localStorage.removeItem('wellnessChallenges');
    localStorage.removeItem('moodEntries');
    localStorage.removeItem('todoItems');
    
    toast({
      title: "Data Cleared",
      description: "All saved data has been cleared from your device."
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Privacy & Security
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <span>Data sharing</span>
          <Switch 
            checked={privacy.dataSharing}
            onCheckedChange={() => handlePrivacyChange('dataSharing')}
          />
        </div>
        <div className="flex justify-between items-center">
          <span>Analytics</span>
          <Switch 
            checked={privacy.analytics}
            onCheckedChange={() => handlePrivacyChange('analytics')}
          />
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">Clear saved data</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Clear All Saved Data</AlertDialogTitle>
              <AlertDialogDescription>
                This will remove all your saved data including preferences, wellness challenges, mood entries, and to-do items. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={clearSavedData} className="bg-red-600 hover:bg-red-700">
                Clear All Data
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
};

export default PrivacySettings;
