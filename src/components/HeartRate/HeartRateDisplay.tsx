import React from "react";
import { Badge } from "@/components/ui/badge";
import { Activity, Heart } from "lucide-react";

interface HeartRateDisplayProps {
  currentBPM: number | null;
  signalQuality: string;
  isMockMode: boolean;
  samplesCount: number;
  isDetecting: boolean;
}

export default function HeartRateDisplay({
  currentBPM,
  signalQuality,
  isMockMode,
  samplesCount,
  isDetecting
}: HeartRateDisplayProps) {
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

  if (!isDetecting) {
    return (
      <div className="text-center text-muted-foreground">
        <Heart className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p>Heart rate monitoring not active</p>
      </div>
    );
  }

  return (
    <div className="text-center space-y-4">
      <div className="flex items-center justify-center gap-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-red-600 flex items-center justify-center gap-2">
            <Heart className={`h-8 w-8 ${currentBPM ? 'animate-pulse' : ''}`} />
            {currentBPM || '--'}
          </div>
          <p className="text-sm text-muted-foreground">BPM</p>
        </div>
        
        {signalQuality && (
          <Badge className={getQualityColor(signalQuality)}>
            {signalQuality}
          </Badge>
        )}
      </div>

      <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Activity className="h-4 w-4" />
          <span>{samplesCount} samples</span>
        </div>
        
        {isMockMode && (
          <Badge variant="outline">
            Mock Mode
          </Badge>
        )}
      </div>
    </div>
  );
}