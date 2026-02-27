
import React from 'react';
import { Palette } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

interface AppearanceSettingsState {
  darkMode: boolean;
  reducedAnimations: boolean;
}

interface AppearanceSettingsProps {
  appearance: AppearanceSettingsState;
  setAppearance: React.Dispatch<React.SetStateAction<AppearanceSettingsState>>;
}

const AppearanceSettings = ({ appearance, setAppearance }: AppearanceSettingsProps) => {
  const { toast } = useToast();

  const handleAppearanceChange = (key: keyof AppearanceSettingsState) => {
    setAppearance(prev => {
      const newValue = !prev[key];
      if (key === 'darkMode') {
        document.documentElement.classList.toggle('dark', newValue);
      }
      toast({
        title: `${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} ${newValue ? 'Enabled' : 'Disabled'}`,
        description: `${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} has been ${newValue ? 'enabled' : 'disabled'}.`
      });
      return { ...prev, [key]: newValue };
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette className="h-5 w-5" />
          Appearance
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <span>Dark mode</span>
          <Switch 
            checked={appearance.darkMode}
            onCheckedChange={() => handleAppearanceChange('darkMode')}
          />
        </div>
        <div className="flex justify-between items-center">
          <span>Reduced animations</span>
          <Switch 
            checked={appearance.reducedAnimations}
            onCheckedChange={() => handleAppearanceChange('reducedAnimations')}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default AppearanceSettings;
