import { useRef, useCallback } from "react";
import { categorizeStressLevel, VoiceFeatures } from "@/utils/voiceStressAnalysis";

interface MockAnalysisProps {
  isAnalyzing: boolean;
  analysisPhase: "starting" | "listening" | "analyzing" | "complete";
  setMicStatus: (status: "on" | "off" | "error") => void;
  setIsAnalyzing: (value: boolean) => void;
  setIsMockMode: (value: boolean) => void;
  setSamplesCount: (value: number | ((prev: number) => number)) => void;
  setAnalysisSeconds: (value: number) => void;
  setAudioLevel: (value: number) => void;
  setIsVoiceDetected: (value: boolean) => void;
  setAnalysisPhase: (phase: "starting" | "listening" | "analyzing" | "complete") => void;
  setFeatures: (features: VoiceFeatures) => void;
  setStressScore: (score: number) => void;
  setStressLevel: (level: string) => void;
  setConfidence: (confidence: number) => void;
  analysisBuffer: React.MutableRefObject<number[]>;
  startTimeRef: React.MutableRefObject<number>;
}

// Mock data generation functions
const generateMockStressLevel = () => {
  const scenarios = [
    { level: "Low", score: 15 + Math.random() * 20, f0: 120 + Math.random() * 40, jitter: 3 + Math.random() * 4 },
    { level: "Moderate", score: 40 + Math.random() * 25, f0: 150 + Math.random() * 50, jitter: 8 + Math.random() * 6 },
    { level: "High", score: 70 + Math.random() * 25, f0: 180 + Math.random() * 60, jitter: 15 + Math.random() * 10 }
  ];
  return scenarios[Math.floor(Math.random() * scenarios.length)];
};

const generateMockFeatures = (scenario: any) => ({
  f0: scenario.f0 + (Math.random() - 0.5) * 10,
  jitter: scenario.jitter + (Math.random() - 0.5) * 2,
  energy: 0.1 + Math.random() * 0.3,
  centroid: 40 + Math.random() * 20,
  zeroCrossing: 0.03 + Math.random() * 0.04
});

const generateMockAudioLevel = () => {
  // Simulate realistic voice activity patterns
  const baseLevel = 30 + Math.sin(Date.now() / 1000) * 15;
  const variation = (Math.random() - 0.5) * 20;
  return Math.max(0, Math.min(100, baseLevel + variation));
};

export function useMockVoiceAnalysis(props: MockAnalysisProps) {
  const mockIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startMockAnalysis = useCallback(() => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const audioContext = new AudioCtx({ sampleRate: 16000 });
    const {
      setIsMockMode,
      setIsAnalyzing,
      setMicStatus,
      setSamplesCount,
      setAnalysisSeconds,
      setAudioLevel,
      setIsVoiceDetected,
      setAnalysisPhase,
      analysisBuffer,
      startTimeRef
    } = props;

    setIsMockMode(true);
    setIsAnalyzing(true);
    setMicStatus("on");
    setSamplesCount(0);
    setAnalysisSeconds(0);
    setAudioLevel(0);
    setIsVoiceDetected(false);
    setAnalysisPhase("starting");
    analysisBuffer.current = [];
    startTimeRef.current = Date.now();

    // Set phase to listening after setup
    setTimeout(() => setAnalysisPhase("listening"), 500);

    const stressScenario = generateMockStressLevel();

    mockIntervalRef.current = setInterval(() => {
      const currentSeconds = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setAnalysisSeconds(currentSeconds);

      if (currentSeconds >= 15) {
        setAnalysisPhase("complete");
        if (mockIntervalRef.current) {
          clearInterval(mockIntervalRef.current);
          mockIntervalRef.current = null;
        }
        return;
      }

      // Generate mock audio level
      const mockLevel = generateMockAudioLevel();
      setAudioLevel(mockLevel);

      // Simulate voice detection
      const isVoice = mockLevel > 20;
      setIsVoiceDetected(isVoice);

      if (isVoice) {
        // Set phase to analyzing once we start getting voice data
        if (analysisBuffer.current.length < 25) {
          setAnalysisPhase("analyzing");
        }

        setSamplesCount(count => count + 1);

        // Generate mock features
        const mockFeatures = generateMockFeatures(stressScenario);
        props.setFeatures(mockFeatures);

        // Add to analysis buffer for temporal smoothing
        const currentScore = stressScenario.score + (Math.random() - 0.5) * 10;
        analysisBuffer.current.push(currentScore);

        // Keep only recent samples
        if (analysisBuffer.current.length > 30) {
          analysisBuffer.current.shift();
        }

        // Calculate smoothed stress score with progressive confidence
        if (analysisBuffer.current.length > 3) {
          const smoothedScore = analysisBuffer.current.reduce((a, b) => a + b, 0) / analysisBuffer.current.length;
          const finalScore = Math.round(smoothedScore);
          const level = categorizeStressLevel(finalScore);

          // Progressive confidence building
          const baseConfidence = 30;
          const sampleBonus = Math.min(60, analysisBuffer.current.length * 2);
          const timeBonus = Math.min(15, currentSeconds * 0.5);
          const conf = Math.min(95, baseConfidence + sampleBonus + timeBonus);

          props.setStressScore(finalScore);
          props.setStressLevel(level);
          props.setConfidence(conf);

          // Set phase to complete after sufficient analysis
          if (analysisBuffer.current.length > 25 && conf > 80) {
            setAnalysisPhase("complete");
          }
        }
      }
    }, 1000);
  }, [props]);

  const stopMockAnalysis = useCallback(() => {
    if (mockIntervalRef.current) {
      clearInterval(mockIntervalRef.current);
      mockIntervalRef.current = null;
    }
  }, []);

  return {
    startMockAnalysis,
    stopMockAnalysis
  };
}
