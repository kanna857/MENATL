
import React from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface VoiceStressGuidanceProps {
  isAnalyzing: boolean;
  analysisSeconds: number;
  isMockMode: boolean;
}

export default function VoiceStressGuidance({
  isAnalyzing,
  analysisSeconds,
  isMockMode
}: VoiceStressGuidanceProps) {
  if (!isAnalyzing) {
    return null;
  }

  // Guidance for Better Results
  if (analysisSeconds < 10 && !isMockMode) {
    return (
      <Alert>
        <AlertDescription className="text-center">
          <div className="font-medium mb-1">💬 Speaking Tips for Better Analysis</div>
          <div className="text-sm">
            Try reading this: "The quick brown fox jumps over the lazy dog. 
            Technology has revolutionized how we communicate and work together. 
            I enjoy spending time outdoors and exploring new places."
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  // Mock Mode Instructions
  if (isMockMode && analysisSeconds < 5) {
    return (
      <Alert>
        <AlertDescription className="text-center">
          <div className="font-medium mb-1">🎭 Mock Analysis Running</div>
          <div className="text-sm">
            The system is generating realistic voice stress patterns to demonstrate the analysis capabilities.
            Watch as confidence builds and stress levels are detected!
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  return null;
}
