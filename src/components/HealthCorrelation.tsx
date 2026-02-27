
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Heart, TrendingUp } from 'lucide-react';

interface CorrelationData {
  mood: string;
  heartRate: number;
  adjustedMood: string;
  confidence: number;
  physiologicalState: string;
  timestamp: string;
}

const HealthCorrelation = () => {
  const [correlations, setCorrelations] = useState<CorrelationData[]>([]);
  const [currentMood, setCurrentMood] = useState<string | null>(null);
  const [currentHeartRate, setCurrentHeartRate] = useState<number | null>(null);

  useEffect(() => {
    // Listen for mood detection events
    const handleMoodDetected = (event: CustomEvent) => {
      setCurrentMood(event.detail.mood);
      correlateHealthData(event.detail.mood, currentHeartRate);
    };

    // Listen for heart rate detection events
    const handleHeartRateDetected = (event: CustomEvent) => {
      setCurrentHeartRate(event.detail.value);
      correlateHealthData(currentMood, event.detail.value);
    };

    window.addEventListener('moodDetected', handleMoodDetected as EventListener);
    window.addEventListener('heartRateDetected', handleHeartRateDetected as EventListener);

    return () => {
      window.removeEventListener('moodDetected', handleMoodDetected as EventListener);
      window.removeEventListener('heartRateDetected', handleHeartRateDetected as EventListener);
    };
  }, [currentMood, currentHeartRate]);

  const correlateHealthData = (mood: string | null, heartRate: number | null) => {
    if (!mood || !heartRate) return;

    const enhancedResult = enhancedMoodDetection(mood, heartRate);
    
    const newCorrelation: CorrelationData = {
      mood,
      heartRate,
      adjustedMood: enhancedResult.mood,
      confidence: enhancedResult.confidence,
      physiologicalState: enhancedResult.physiological_state,
      timestamp: new Date().toISOString()
    };

    setCorrelations(prev => [newCorrelation, ...prev.slice(0, 9)]);
  };

  const enhancedMoodDetection = (facialMood: string, heartRate: number) => {
    let adjustedMood = facialMood;
    let confidence = 70; // base confidence
    
    if (heartRate > 100 && facialMood === 'Neutral') {
      adjustedMood = 'Anxious';
      confidence = 85;
    } else if (heartRate < 60 && facialMood === 'Happy') {
      adjustedMood = 'Relaxed';
      confidence = 90;
    } else if (heartRate > 90 && facialMood === 'Sad') {
      adjustedMood = 'Stressed';
      confidence = 80;
    } else if (heartRate >= 60 && heartRate <= 90) {
      confidence = Math.min(confidence + 15, 95);
    }
    
    return {
      mood: adjustedMood,
      confidence,
      physiological_state: categorizeHeartRate(heartRate)
    };
  };

  const categorizeHeartRate = (bpm: number) => {
    if (bpm < 60) return 'Bradycardia (Low)';
    if (bpm > 100) return 'Tachycardia (High)';
    if (bpm >= 60 && bpm <= 70) return 'Relaxed State';
    if (bpm >= 71 && bpm <= 90) return 'Normal Active';
    return 'Slightly Elevated';
  };

  const getMoodColor = (mood: string) => {
    const colors: { [key: string]: string } = {
      'Happy': 'bg-green-500',
      'Sad': 'bg-blue-500',
      'Angry': 'bg-red-500',
      'Anxious': 'bg-orange-500',
      'Relaxed': 'bg-purple-500',
      'Stressed': 'bg-yellow-500',
      'Neutral': 'bg-gray-500'
    };
    return colors[mood] || 'bg-gray-500';
  };

  const getPhysiologicalColor = (state: string) => {
    if (state.includes('Low')) return 'bg-blue-500';
    if (state.includes('High')) return 'bg-red-500';
    if (state.includes('Relaxed')) return 'bg-green-500';
    return 'bg-gray-500';
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          AI Health Correlation Analysis
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Advanced mood-heart rate correlation using AI analysis
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="h-4 w-4" />
              <span className="font-medium">Current Mood</span>
            </div>
            {currentMood ? (
              <Badge className={getMoodColor(currentMood)}>
                {currentMood}
              </Badge>
            ) : (
              <span className="text-muted-foreground">No mood detected</span>
            )}
          </div>
          
          <div className="p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Heart className="h-4 w-4" />
              <span className="font-medium">Current Heart Rate</span>
            </div>
            {currentHeartRate ? (
              <span className="text-lg font-bold">{currentHeartRate} BPM</span>
            ) : (
              <span className="text-muted-foreground">No heart rate detected</span>
            )}
          </div>
        </div>

        {/* Correlation Results */}
        <div className="space-y-3">
          <h4 className="font-medium flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Health Correlations
          </h4>
          
          {correlations.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>Detect your mood and heart rate to see AI correlation analysis</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {correlations.map((correlation, index) => (
                <div key={index} className="border rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge className={getMoodColor(correlation.mood)}>
                        {correlation.mood}
                      </Badge>
                      <span className="text-sm">→</span>
                      <Badge className={getMoodColor(correlation.adjustedMood)}>
                        {correlation.adjustedMood}
                      </Badge>
                    </div>
                    <span className="text-sm font-medium">{correlation.heartRate} BPM</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs">
                    <Badge className={getPhysiologicalColor(correlation.physiologicalState)}>
                      {correlation.physiologicalState}
                    </Badge>
                    <span className="text-muted-foreground">
                      Confidence: {correlation.confidence}%
                    </span>
                    <span className="text-muted-foreground">
                      {new Date(correlation.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AI Insights */}
        {correlations.length > 0 && (
          <div className="p-4 bg-primary/10 rounded-lg">
            <h4 className="font-medium mb-2">AI Health Insights</h4>
            <p className="text-sm text-muted-foreground">
              Based on your recent data: Your mood and heart rate patterns suggest{' '}
              {correlations[0]?.physiologicalState.toLowerCase()}. 
              {correlations[0]?.adjustedMood !== correlations[0]?.mood && 
                ` AI analysis adjusted your mood from ${correlations[0]?.mood} to ${correlations[0]?.adjustedMood} based on physiological indicators.`
              }
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default HealthCorrelation;
