
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { History, Trash2, Eye } from 'lucide-react';
import type { SimulationResultData } from '@/pages/DigitalClone';

interface SimulationHistoryProps {
  simulations: SimulationResultData[];
  onDelete: (id: string) => void;
  onSelect: (simulation: SimulationResultData) => void;
  currentSimulation: SimulationResultData | null;
}

const SimulationHistory = ({ simulations, onDelete, onSelect, currentSimulation }: SimulationHistoryProps) => {
  if (simulations.length === 0) {
    return null;
  }

  return (
    <Card className="bg-slate-800/50 border-slate-700 text-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History />
          Simulation History
        </CardTitle>
        <CardDescription className="text-slate-400">
          View and manage your previous simulations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {simulations.map((simulation) => (
            <div 
              key={simulation.id} 
              className={`p-3 rounded-lg border transition-colors ${
                currentSimulation?.id === simulation.id 
                  ? 'border-purple-500 bg-purple-500/10' 
                  : 'border-slate-600 bg-slate-700/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="font-medium text-sm">{simulation.treatment}</div>
                  <div className="text-xs text-slate-400">
                    {simulation.timestamp.toLocaleDateString()} at {simulation.timestamp.toLocaleTimeString()}
                  </div>
                  <div className="flex gap-4 mt-1 text-xs">
                    <span className="text-green-400">Effectiveness: {simulation.effectiveness}%</span>
                    <span className="text-yellow-400">Risk: {simulation.sideEffectRisk}%</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onSelect(simulation)}
                    className="h-8 w-8 p-0"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDelete(simulation.id)}
                    className="h-8 w-8 p-0 text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default SimulationHistory;
