import React from "react";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp } from "lucide-react";

export interface HRReading {
  bpm: number;
  timestamp: string;
  quality: string;
  hrv?: number;
}

interface ReadingsHistoryProps {
  readings: HRReading[];
}

export default function ReadingsHistory({ readings }: ReadingsHistoryProps) {
  if (readings.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-4">
        <Clock className="h-6 w-6 mx-auto mb-2 opacity-50" />
        <p className="text-sm">No readings yet</p>
      </div>
    );
  }

  const getQualityColor = (quality: string) => {
    switch (quality.toLowerCase()) {
      case 'excellent': return 'bg-green-500 text-white';
      case 'good': return 'bg-green-400 text-white';
      case 'fair': return 'bg-yellow-400 text-black';
      case 'poor': return 'bg-red-500 text-white';
      case 'normal': return 'bg-blue-500 text-white';
      case 'elevated': return 'bg-orange-500 text-white';
      case 'low': return 'bg-purple-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const averageBPM = Math.round(readings.reduce((sum, r) => sum + r.bpm, 0) / readings.length);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium flex items-center gap-2">
          <TrendingUp className="h-4 w-4" />
          Recent Readings
        </h3>
        <Badge variant="outline">
          Avg: {averageBPM} BPM
        </Badge>
      </div>
      
      <div className="space-y-2 max-h-32 overflow-y-auto">
        {readings.slice(-5).reverse().map((reading, index) => (
          <div key={index} className="flex items-center justify-between text-sm border rounded p-2">
            <div className="flex items-center gap-3">
              <span className="font-mono font-medium">{reading.bpm} BPM</span>
              {reading.hrv && (
                <span className="text-muted-foreground">HRV: {reading.hrv}ms</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Badge className={getQualityColor(reading.quality)} variant="secondary">
                {reading.quality}
              </Badge>
              <span className="text-muted-foreground text-xs">
                {formatTime(reading.timestamp)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}