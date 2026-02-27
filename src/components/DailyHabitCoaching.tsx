
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const DailyHabitCoaching = () => {
  const [habitGoal, setHabitGoal] = useState('');
  const { toast } = useToast();

  const addHabitToTodo = () => {
    if (habitGoal.trim()) {
      console.log('Adding habit to To-Do list:', habitGoal);
      
      const habitToAdd = { text: `Daily Habit: ${habitGoal}`, category: 'habit' };
      
      // Store in localStorage for cross-page persistence
      const existingPendingGoals = localStorage.getItem('pendingGoals');
      const pendingGoals = existingPendingGoals ? JSON.parse(existingPendingGoals) : [];
      const updatedPendingGoals = [...pendingGoals, habitToAdd];
      localStorage.setItem('pendingGoals', JSON.stringify(updatedPendingGoals));
      
      // Also dispatch event for same-page listening
      const event = new CustomEvent('goalAdded', { 
        detail: { goal: habitToAdd.text, category: habitToAdd.category } 
      });
      window.dispatchEvent(event);
      
      toast({
        title: "Habit Added",
        description: "Your daily habit has been added to your to-do list!"
      });
      
      setHabitGoal('');
    } else {
      toast({
        title: "No Habit Entered",
        description: "Please enter a habit before adding to your to-do list.",
        variant: "destructive"
      });
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">🏃‍♂️ Daily Habit Coaching</CardTitle>
        <p className="text-sm text-muted-foreground">Build healthy habits one day at a time</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">Today's Focus</h4>
          <p className="text-sm text-blue-700">
            Start with small, achievable habits. Consistency is more important than perfection!
          </p>
        </div>

        <div>
          <Label htmlFor="habit-goal">New Daily Habit</Label>
          <Input
            id="habit-goal"
            placeholder="e.g., Drink 8 glasses of water daily"
            value={habitGoal}
            onChange={(e) => setHabitGoal(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addHabitToTodo()}
          />
        </div>

        <div className="space-y-2">
          <h4 className="font-medium">Suggested Habits:</h4>
          <div className="grid grid-cols-1 gap-2">
            {[
              'Take a 10-minute walk after meals',
              'Practice 5 minutes of deep breathing',
              'Drink a glass of water upon waking',
              'Do 10 push-ups or squats',
              'Read for 15 minutes before bed'
            ].map((suggestion, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="text-left justify-start h-auto p-2 text-xs"
                onClick={() => setHabitGoal(suggestion)}
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>

        <Button onClick={addHabitToTodo} className="w-full bg-green-500 hover:bg-green-600">
          Add habit to your To-Do list
        </Button>
      </CardContent>
    </Card>
  );
};

export default DailyHabitCoaching;
