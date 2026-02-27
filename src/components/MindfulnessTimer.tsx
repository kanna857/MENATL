
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const MindfulnessTimer = () => {
  const [duration, setDuration] = useState(5);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const startTimer = () => {
    setTimeLeft(duration * 60);
    setIsActive(true);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">🧘 Mindfulness Timer</CardTitle>
        <p className="text-sm text-muted-foreground">Take a moment to center yourself</p>
      </CardHeader>
      <CardContent className="space-y-4 text-center">
        <div>
          <Label htmlFor="duration">Duration (minutes)</Label>
          <Input
            id="duration"
            type="number"
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value) || 5)}
            disabled={isActive}
            className="text-center"
          />
        </div>

        <div className="text-4xl font-mono font-bold text-primary">
          {timeLeft > 0 ? formatTime(timeLeft) : `${duration.toString().padStart(2, '0')}:00`}
        </div>

        <div className="flex gap-2">
          <Button
            onClick={startTimer}
            disabled={isActive}
            className="flex-1"
          >
            Start
          </Button>
          <Button
            onClick={resetTimer}
            variant="outline"
            className="flex-1"
          >
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MindfulnessTimer;
