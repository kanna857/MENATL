
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Bot, History, BrainCircuit } from 'lucide-react';

const AnalyticsItem = ({ label, value, unit, progressColor, textColor }) => (
    <div>
        <div className="flex justify-between items-center mb-1 text-sm">
            <span className="text-slate-300">{label}</span>
            <span className={`font-mono font-semibold ${textColor}`}>{value.toFixed(1)}{unit}</span>
        </div>
        <Progress value={value} className={`h-2 ${progressColor}`} />
    </div>
);


const AdvancedAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    twinAccuracy: 98.5,
    aiLearningProgress: 75.2,
    historicalSims: 142,
    patternsRecognized: 34,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setAnalytics(prev => ({
        ...prev,
        twinAccuracy: Math.min(99.9, prev.twinAccuracy + Math.random() * 0.1),
        aiLearningProgress: Math.min(100, prev.aiLearningProgress + Math.random() * 0.2),
        historicalSims: prev.historicalSims + 1,
        patternsRecognized: prev.patternsRecognized + (Math.random() > 0.8 ? 1 : 0),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-slate-800/50 border-slate-700 text-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot />
          Advanced Analytics
        </CardTitle>
        <CardDescription className="text-slate-400">AI model performance and data insights.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <AnalyticsItem label="Digital Twin Accuracy" value={analytics.twinAccuracy} unit="%" textColor="text-green-400" progressColor="[&>div]:bg-green-400" />
        <AnalyticsItem label="AI Learning Progress" value={analytics.aiLearningProgress} unit="%" textColor="text-blue-400" progressColor="[&>div]:bg-blue-400" />
        
        <div className="flex items-center justify-between text-sm pt-2">
            <div className="flex items-center gap-2 text-slate-300">
                <History className="w-4 h-4" />
                <span>Historical Simulations</span>
            </div>
            <span className="font-mono font-semibold text-purple-400">{analytics.historicalSims}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-slate-300">
                <BrainCircuit className="w-4 h-4" />
                <span>Patterns Recognized</span>
            </div>
            <span className="font-mono font-semibold text-orange-400">{analytics.patternsRecognized}</span>
        </div>

      </CardContent>
    </Card>
  );
};

export default AdvancedAnalytics;
