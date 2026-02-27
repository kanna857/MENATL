
import React from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface VoiceStressRecommendationsProps {
  stressLevel: string;
  confidence: number;
  isMockMode: boolean;
}

export default function VoiceStressRecommendations({
  stressLevel,
  confidence,
  isMockMode
}: VoiceStressRecommendationsProps) {
  if (confidence <= 70) {
    return null;
  }

  if (stressLevel === "High") {
    return (
      <Alert variant="destructive">
        <AlertDescription className="space-y-2">
          <div className="font-medium">🚨 High Stress Detected</div>
          <div className="text-sm">
            {isMockMode ? "In a real scenario, this would indicate" : "Your voice shows signs of elevated stress. Consider"}:
            • Taking deep, slow breaths
            • Speaking more slowly and deliberately
            • Taking a short break if possible
            • Practicing relaxation techniques
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  if (stressLevel === "Moderate") {
    return (
      <Alert className="border-yellow-300 bg-yellow-50">
        <AlertDescription className="space-y-2">
          <div className="font-medium text-yellow-800">⚠️ Moderate Stress Detected</div>
          <div className="text-sm text-yellow-800">
            {isMockMode ? "In a real scenario, this would suggest" : "Your voice indicates some stress. Try"}:
            • Slowing down your speech pace
            • Taking deeper breaths between sentences
            • Doing a quick mindfulness exercise
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  if (stressLevel === "Low") {
    return (
      <Alert className="border-green-300 bg-green-50">
        <AlertDescription className="space-y-2">
          <div className="font-medium text-green-800">✅ Low Stress - Great Job!</div>
          <div className="text-sm text-green-800">
            {isMockMode 
              ? "This simulation shows ideal voice patterns with good control and relaxed state."
              : "Your voice sounds calm and relaxed. You're maintaining good vocal control and seem to be in a positive state."
            }
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  return null;
}
