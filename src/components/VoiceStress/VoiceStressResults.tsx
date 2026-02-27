
import React from "react";
import { Badge } from "@/components/ui/badge";

interface VoiceStressResultsProps {
  stressLevel: string;
  stressScore: number;
  confidence: number;
  analysisSeconds: number;
  isMockMode: boolean;
  features: any;
}

export default function VoiceStressResults({
  stressLevel,
  stressScore,
  confidence,
  analysisSeconds,
  isMockMode,
  features
}: VoiceStressResultsProps) {
  if (!stressLevel || !confidence || confidence <= 40) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="text-center space-y-3">
        <Badge 
          variant={stressLevel === "High" ? "destructive" : "default"}
          className={`text-lg py-2 px-4 ${
            stressLevel === "High" ? "bg-red-500 text-white"
            : stressLevel === "Moderate" ? "bg-yellow-500 text-black"
            : "bg-green-500 text-white"
          }`}
        >
          Stress Level: {stressLevel} ({stressScore}/100)
        </Badge>
        
        <div className="flex justify-center gap-4 text-sm">
          <span className="text-muted-foreground">
            Confidence: {confidence}%
          </span>
          <span className="text-muted-foreground">
            Analysis: {analysisSeconds}s
          </span>
          {isMockMode && (
            <span className="text-blue-600 font-medium">
              Mock Data
            </span>
          )}
        </div>
      </div>
      
      {/* Detailed Voice Features */}
      {features && (
        <div className="bg-white border rounded-lg p-4">
          <h4 className="font-semibold mb-3 text-center">
            Voice Analysis Details {isMockMode && <span className="text-blue-600 text-sm">(Simulated)</span>}
          </h4>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="space-y-1">
              <span className="font-medium text-blue-600">Pitch (F0):</span>
              <div>{features.f0?.toFixed(1)} Hz</div>
              <div className="text-xs text-muted-foreground">
                {features.f0 > 200 ? "High" : features.f0 > 120 ? "Normal" : "Low"}
              </div>
            </div>
            <div className="space-y-1">
              <span className="font-medium text-green-600">Voice Stability:</span>
              <div>{features.jitter?.toFixed(1)}% jitter</div>
              <div className="text-xs text-muted-foreground">
                {features.jitter < 5 ? "Very Stable" : features.jitter < 10 ? "Stable" : "Unstable"}
              </div>
            </div>
            <div className="space-y-1">
              <span className="font-medium text-purple-600">Voice Energy:</span>
              <div>{features.energy?.toFixed(3)}</div>
              <div className="text-xs text-muted-foreground">
                {features.energy > 0.2 ? "High" : features.energy > 0.1 ? "Medium" : "Low"}
              </div>
            </div>
            <div className="space-y-1">
              <span className="font-medium text-orange-600">Spectral Quality:</span>
              <div>{features.centroid?.toFixed(1)}</div>
              <div className="text-xs text-muted-foreground">
                Voice clarity index
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
