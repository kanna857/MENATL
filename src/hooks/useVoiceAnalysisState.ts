import { useState, useRef } from "react";
import { VoiceFeatures } from "@/utils/voiceStressAnalysis";

export function useVoiceAnalysisState() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMockMode, setIsMockMode] = useState(false);
  const [stressScore, setStressScore] = useState<number | null>(null);
  const [stressLevel, setStressLevel] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [features, setFeatures] = useState<VoiceFeatures | null>(null);
  const [micStatus, setMicStatus] = useState<"on" | "off" | "error">("off");
  const [samplesCount, setSamplesCount] = useState(0);
  const [analysisSeconds, setAnalysisSeconds] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  const [isVoiceDetected, setIsVoiceDetected] = useState(false);
  const [analysisPhase, setAnalysisPhase] = useState<"starting" | "listening" | "analyzing" | "complete">("starting");

  // Shared refs
  const analysisBuffer = useRef<number[]>([]);
  const startTimeRef = useRef<number>(0);

  const resetState = () => {
    setMicStatus("off");
    setIsAnalyzing(false);
    setIsMockMode(false);
    setStressScore(null);
    setStressLevel(null);
    setConfidence(null);
    setFeatures(null);
    setSamplesCount(0);
    setAnalysisSeconds(0);
    setAudioLevel(0);
    setIsVoiceDetected(false);
    setAnalysisPhase("starting");
    analysisBuffer.current = [];
  };

  return {
    // State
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

    // State setters
    setIsAnalyzing,
    setIsMockMode,
    setStressScore,
    setStressLevel,
    setConfidence,
    setFeatures,
    setMicStatus,
    setSamplesCount,
    setAnalysisSeconds,
    setAudioLevel,
    setIsVoiceDetected,
    setAnalysisPhase,

    // Refs
    analysisBuffer,
    startTimeRef,

    // Utils
    resetState
  };
}
