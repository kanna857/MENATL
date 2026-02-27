
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const ReminderSetter = () => {
  const [reminderText, setReminderText] = useState('');
  const [reminderDate, setReminderDate] = useState('');
  const [reminderTime, setReminderTime] = useState('');

  const setReminder = () => {
    if (reminderText && reminderDate && reminderTime) {
      console.log('Setting reminder:', { reminderText, reminderDate, reminderTime });
      // This would typically integrate with a notification system
      setReminderText('');
      setReminderDate('');
      setReminderTime('');
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">⏰ Set a Reminder</CardTitle>
        <p className="text-sm text-muted-foreground">Never miss important health-related reminders</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="reminder-details">Reminder Details</Label>
          <Textarea
            id="reminder-details"
            placeholder="e.g., Take evening medication"
            value={reminderText}
            onChange={(e) => setReminderText(e.target.value)}
            className="h-20"
          />
        </div>

        <div>
          <Label htmlFor="reminder-date">Date</Label>
          <Input
            id="reminder-date"
            type="date"
            value={reminderDate}
            onChange={(e) => setReminderDate(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="reminder-time">Time</Label>
          <Input
            id="reminder-time"
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
          />
        </div>

        <Button onClick={setReminder} className="w-full">
          Set Reminder
        </Button>
      </CardContent>
    </Card>
  );
};

export default ReminderSetter;
