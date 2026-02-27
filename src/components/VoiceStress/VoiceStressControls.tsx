
import React from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Play } from "lucide-react";

interface VoiceStressControlsProps {
  isAnalyzing: boolean;
  isMockMode: boolean;
  micStatus: "on" | "off" | "error";
  startAnalysis: () => void;
  startMockAnalysis: () => void;
  stopAnalysis: () => void;
}

export default function VoiceStressControls({
  isAnalyzing,
  isMockMode,
  micStatus,
  startAnalysis,
  startMockAnalysis,
  stopAnalysis
}: VoiceStressControlsProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      {!isAnalyzing ? (
        <div className="flex gap-2 w-full max-w-md">
          <Button
            variant="default"
            onClick={startAnalysis}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
            size="lg"
          >
            <Mic className="mr-2 h-4 w-4" />
            Real Analysis
          </Button>
          <Button
            variant="outline"
            onClick={startMockAnalysis}
            className="flex-1 border-blue-300 text-blue-700 hover:bg-blue-50"
            size="lg"
          >
            <Play className="mr-2 h-4 w-4" />
            Mock Mode
          </Button>
        </div>
      ) : (
        <Button
          variant="destructive"
          onClick={stopAnalysis}
          className="w-full max-w-xs"
          size="lg"
        >
          <MicOff className="mr-2 h-4 w-4" />
          Stop Analysis
        </Button>
      )}

      {/* Microphone Error */}
      {micStatus === "error" && (
        <Alert variant="destructive">
          <AlertDescription>
            <div className="space-y-2">
              <div className="font-medium">Microphone Access Error</div>
              <div className="text-sm">
                Please allow microphone access and ensure no other applications are using it.
                Try refreshing the page if the issue persists, or use Mock Mode for demonstration.
              </div>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Analysis Active Indicator */}
      {isAnalyzing && (
        <Alert className="border-blue-300 bg-blue-50">
          <AlertDescription className="text-center">
            <div className="font-medium text-blue-800">🎤 Live Analysis Active</div>
            <div className="text-sm text-blue-700">
              Speak naturally for 10-15 seconds. The AI is detecting stress indicators.
            </div>
          </AlertDescription>
        </Alert>
      )}


    </div>
  );
}
