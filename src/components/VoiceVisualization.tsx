
import React from "react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface VoiceVisualizationProps {
  audioLevel: number;
  isVoiceDetected: boolean;
  analysisPhase: "starting" | "listening" | "analyzing" | "complete";
  analysisSeconds: number;
  samplesCount: number;
  isMockMode?: boolean;
}

export default function VoiceVisualization({
  audioLevel,
  isVoiceDetected,
  analysisPhase,
  analysisSeconds,
  samplesCount,
  isMockMode = false
}: VoiceVisualizationProps) {
  const getPhaseMessage = () => {
    if (isMockMode) {
      switch (analysisPhase) {
        case "starting":
          return "🎭 Starting mock analysis...";
        case "listening":
          return "🤖 Simulating voice detection...";
        case "analyzing":
          return "🧠 Processing mock voice patterns...";
        case "complete":
          return "✅ Mock analysis complete!";
        default:
          return "🎭 Mock mode ready";
      }
    }

    switch (analysisPhase) {
      case "starting":
        return "🎤 Please click 'Allow' in your browser's popup...";
      case "listening":
        return isVoiceDetected ? "👂 Voice detected! Keep speaking..." : "🗣️ Speak clearly and naturally";
      case "analyzing":
        return "🧠 Analyzing your voice patterns...";
      case "complete":
        return "✅ Analysis complete!";
      default:
        return "🎤 Ready to listen";
    }
  };

  const getVolumeColor = () => {
    if (audioLevel < 20) return "bg-red-500";
    if (audioLevel < 50) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getVolumeMessage = () => {
    if (isMockMode) {
      if (audioLevel < 20) return "Simulating low volume";
      if (audioLevel < 50) return "Simulating good volume";
      return "Simulating perfect volume";
    }

    if (audioLevel < 20) return "Speak louder";
    if (audioLevel < 50) return "Good volume";
    return "Perfect volume";
  };

  return (
    <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
      {/* Phase Status */}
      <div className="text-center">
        <div className={`text-lg font-semibold mb-2 ${isMockMode ? 'text-blue-600' : 'text-blue-600'}`}>
          {getPhaseMessage()}
        </div>
        <div className="text-sm text-muted-foreground">
          Analysis time: {analysisSeconds}s • Voice samples: {samplesCount}
          {isMockMode && " (simulated)"}
        </div>
      </div>

      {/* Audio Level Visualization */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm">
          <span>{isMockMode ? "Audio Level (Mock):" : "Audio Level:"}</span>
          <Badge variant={audioLevel > 20 ? "default" : "destructive"}>
            {getVolumeMessage()}
          </Badge>
        </div>
        <Progress
          value={audioLevel}
          className="h-3"
        />
        <div className="grid grid-cols-5 gap-1 h-8">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={`rounded ${audioLevel > (i * 20)
                ? getVolumeColor()
                : "bg-gray-300"
                } transition-colors duration-100`}
            />
          ))}
        </div>
      </div>

      {/* Voice Detection Status */}
      <div className="flex items-center justify-center gap-3">
        <div className={`w-4 h-4 rounded-full ${isVoiceDetected ? "bg-green-500 animate-pulse" : "bg-gray-400"
          }`} />
        <span className="text-sm font-medium">
          {isMockMode
            ? (isVoiceDetected ? "Mock Voice Detected" : "Simulating Silence")
            : (isVoiceDetected ? "Voice Detected" : "No Voice Detected")
          }
        </span>
      </div>

      {/* Progress Recommendations */}
      {!isMockMode && analysisSeconds < 15 && (
        <div className="text-center text-sm text-blue-600 bg-blue-50 p-2 rounded">
          💡 Speak for at least 15 seconds for accurate results
        </div>
      )}

      {!isMockMode && analysisSeconds >= 15 && samplesCount < 50 && (
        <div className="text-center text-sm text-yellow-600 bg-yellow-50 p-2 rounded">
          ⏳ Keep speaking... building confidence in analysis
        </div>
      )}

      {isMockMode && analysisSeconds < 10 && (
        <div className="text-center text-sm text-blue-600 bg-blue-50 p-2 rounded">
          🎭 Mock analysis in progress... generating realistic voice patterns
        </div>
      )}
    </div>
  );
}
