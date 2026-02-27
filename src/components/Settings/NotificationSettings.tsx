
import React from 'react';
import { Bell } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

interface NotificationSettings {
  moodReminders: boolean;
  healthNewsUpdates: boolean;
  taskReminders: boolean;
}

interface NotificationSettingsProps {
  notifications: NotificationSettings;
  setNotifications: React.Dispatch<React.SetStateAction<NotificationSettings>>;
}

const NotificationSettingsComponent = ({ notifications, setNotifications }: NotificationSettingsProps) => {
  const { toast } = useToast();

  const handleNotificationChange = (key: keyof NotificationSettings) => {
    setNotifications(prev => {
      const newValue = !prev[key];
      toast({
        title: `${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} ${newValue ? 'Enabled' : 'Disabled'}`,
        description: `${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} notifications have been ${newValue ? 'turned on' : 'turned off'}.`
      });
      return { ...prev, [key]: newValue };
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notifications
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <span>Mood reminders</span>
          <Switch 
            checked={notifications.moodReminders}
            onCheckedChange={() => handleNotificationChange('moodReminders')}
          />
        </div>
        <div className="flex justify-between items-center">
          <span>Health news updates</span>
          <Switch 
            checked={notifications.healthNewsUpdates}
            onCheckedChange={() => handleNotificationChange('healthNewsUpdates')}
          />
        </div>
        <div className="flex justify-between items-center">
          <span>Task reminders</span>
          <Switch 
            checked={notifications.taskReminders}
            onCheckedChange={() => handleNotificationChange('taskReminders')}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationSettingsComponent;
