
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Target, ShieldAlert, BadgeCheck, CalendarDays, BarChart } from 'lucide-react';
import type { SimulationResultData } from '@/pages/DigitalClone';

interface SimulationResultsProps {
  result: SimulationResultData | null;
}

const ResultItem = ({ icon: Icon, label, value, unit, colorClass }) => (
  <div className="flex items-center justify-between text-sm">
    <div className="flex items-center gap-2 text-slate-300">
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </div>
    <span className={`font-semibold ${colorClass}`}>{value}{unit}</span>
  </div>
);

const SimulationResults = ({ result }: SimulationResultsProps) => {
  return (
    <Card className="bg-slate-800/50 border-slate-700 text-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart />
          Simulation Results
        </CardTitle>
        <CardDescription className="text-slate-400">
          {result ? `Prediction for "${result.treatment}"` : 'Awaiting simulation...'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {result ? (
          <div className="space-y-4 animate-fade-in">
            <div>
              <ResultItem icon={Target} label="Effectiveness" value={result.effectiveness} unit="%" colorClass="text-green-400" />
              <Progress value={result.effectiveness} className="h-2 mt-1 [&>div]:bg-green-400" />
            </div>
            <div>
              <ResultItem icon={ShieldAlert} label="Side Effect Risk" value={result.sideEffectRisk} unit="%" colorClass="text-yellow-400" />
              <Progress value={result.sideEffectRisk} className="h-2 mt-1 [&>div]:bg-yellow-400" />
            </div>
            <div>
              <ResultItem icon={BadgeCheck} label="Confidence Score" value={result.confidence} unit="%" colorClass="text-blue-400" />
              <Progress value={result.confidence} className="h-2 mt-1 [&>div]:bg-blue-400" />
            </div>
            <div>
              <ResultItem icon={CalendarDays} label="Expected Timeline" value={result.timeline} unit=" weeks" colorClass="text-purple-400" />
               <Progress value={(result.timeline / 12) * 100} className="h-2 mt-1 [&>div]:bg-purple-400" />
            </div>
          </div>
        ) : (
          <div className="text-center text-slate-400 py-8">
            <p>Run a simulation to see the predicted results.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SimulationResults;
