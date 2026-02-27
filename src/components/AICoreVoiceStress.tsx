
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useVoiceStressDetection } from "@/hooks/useVoiceStressDetection";
import VoiceVisualization from "./VoiceVisualization";
import VoiceStressHeader from "./VoiceStress/VoiceStressHeader";
import VoiceStressControls from "./VoiceStress/VoiceStressControls";
import VoiceStressResults from "./VoiceStress/VoiceStressResults";
import VoiceStressRecommendations from "./VoiceStress/VoiceStressRecommendations";
import VoiceStressGuidance from "./VoiceStress/VoiceStressGuidance";
import VoiceStressFinalReport from "./VoiceStress/VoiceStressFinalReport";

export default function AICoreVoiceStress() {
  const {
    isAnalyzing,
    isMockMode,
    stressScore,
    stressLevel,
    confidence,
    features,
    micStatus,
    samplesCount,
    analysisSeconds,
    audioLevel,
    isVoiceDetected,
    analysisPhase,
    startAnalysis,
    startMockAnalysis,
    stopAnalysis
  } = useVoiceStressDetection();

  const { toast } = useToast();

  // Listen for voice analysis errors
  React.useEffect(() => {
    const handleVoiceError = (event: CustomEvent) => {
      toast({
        title: "Voice Analysis Error",
        description: event.detail.message,
        variant: "destructive"
      });
    };

    window.addEventListener('voiceAnalysisError' as any, handleVoiceError);
    return () => window.removeEventListener('voiceAnalysisError' as any, handleVoiceError);
  }, [toast]);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <VoiceStressHeader isMockMode={isMockMode} />

      <CardContent className="space-y-6">
        <VoiceStressControls
          isAnalyzing={isAnalyzing}
          isMockMode={isMockMode}
          micStatus={micStatus}
          startAnalysis={startAnalysis}
          startMockAnalysis={startMockAnalysis}
          stopAnalysis={stopAnalysis}
        />

        {/* Final Report — shown once analysis completes */}
        {analysisPhase === "complete" && (
          <VoiceStressFinalReport
            stressLevel={stressLevel}
            stressScore={stressScore ?? null}
            confidence={confidence ?? null}
            features={features}
            samplesCount={samplesCount}
            analysisSeconds={analysisSeconds}
            isMockMode={isMockMode}
            onRestart={stopAnalysis}
          />
        )}

        {/* Live Visualization — shown only while capturing */}
        {isAnalyzing && analysisPhase !== "complete" && (
          <>
            <VoiceVisualization
              audioLevel={audioLevel}
              isVoiceDetected={isVoiceDetected}
              analysisPhase={analysisPhase}
              analysisSeconds={analysisSeconds}
              samplesCount={samplesCount}
              isMockMode={isMockMode}
            />

            {/* Stress Analysis Results */}
            {(stressLevel && confidence && confidence > 30) && (
              <VoiceStressResults
                stressLevel={stressLevel}
                stressScore={stressScore || 0}
                confidence={confidence}
                analysisSeconds={analysisSeconds}
                isMockMode={isMockMode}
                features={features}
              />
            )}

            {/* Stress Level Recommendations */}
            {(stressLevel && confidence && confidence > 50) && (
              <VoiceStressRecommendations
                stressLevel={stressLevel}
                confidence={confidence}
                isMockMode={isMockMode}
              />
            )}

            {/* Guidance Messages */}
            <VoiceStressGuidance
              isAnalyzing={isAnalyzing}
              analysisSeconds={analysisSeconds}
              isMockMode={isMockMode}
            />
          </>
        )}
      </CardContent>
    </Card>
  );
}
