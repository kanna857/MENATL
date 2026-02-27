
import React from "react";
import { CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Mic } from "lucide-react";

interface VoiceStressHeaderProps {
  isMockMode: boolean;
}

export default function VoiceStressHeader({ isMockMode }: VoiceStressHeaderProps) {
  return (
    <>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mic className="h-5 w-5 text-blue-600" />
          AI Voice Stress Detection
          {isMockMode && <Badge variant="secondary">Mock Mode</Badge>}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {isMockMode 
            ? "Demonstration mode with realistic stress analysis simulation"
            : "Advanced AI analyzes your voice patterns in real-time to detect stress levels. Speak naturally about any topic for 15-30 seconds for best results."
          }
        </p>
      </CardHeader>
      
      <Alert>
        <AlertDescription>
          <div className="space-y-2">
            <div className="font-medium">Enhanced Voice Analysis Features:</div>
            <ul className="text-sm space-y-1 ml-4 list-disc">
              <li>Real-time pitch stability and vocal jitter detection</li>
              <li>Spectral analysis for voice quality assessment</li>
              <li>Energy level monitoring and temporal smoothing</li>
              <li>Progressive confidence building with voice activity detection</li>
              {isMockMode && <li className="text-blue-600 font-medium">Mock mode: Generating realistic stress patterns for demonstration</li>}
            </ul>
            <Badge variant="secondary" className="mt-2">Enhanced v2.1</Badge>
          </div>
        </AlertDescription>
      </Alert>
    </>
  );
}
