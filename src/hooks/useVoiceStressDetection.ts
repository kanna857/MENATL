
import { useCallback } from "react";
import { useVoiceAnalysisState } from "./useVoiceAnalysisState";
import { useMockVoiceAnalysis } from "./useMockVoiceAnalysis";
import { useRealVoiceAnalysis } from "./useRealVoiceAnalysis";

export function useVoiceStressDetection() {
  const state = useVoiceAnalysisState();
  
  const mockAnalysis = useMockVoiceAnalysis({
    isAnalyzing: state.isAnalyzing,
    analysisPhase: state.analysisPhase,
    setMicStatus: state.setMicStatus,
    setIsAnalyzing: state.setIsAnalyzing,
    setIsMockMode: state.setIsMockMode,
    setSamplesCount: state.setSamplesCount,
    setAnalysisSeconds: state.setAnalysisSeconds,
    setAudioLevel: state.setAudioLevel,
    setIsVoiceDetected: state.setIsVoiceDetected,
    setAnalysisPhase: state.setAnalysisPhase,
    setFeatures: state.setFeatures,
    setStressScore: state.setStressScore,
    setStressLevel: state.setStressLevel,
    setConfidence: state.setConfidence,
    analysisBuffer: state.analysisBuffer,
    startTimeRef: state.startTimeRef
  });

  const realAnalysis = useRealVoiceAnalysis({
    isAnalyzing: state.isAnalyzing,
    isMockMode: state.isMockMode,
    analysisPhase: state.analysisPhase,
    setMicStatus: state.setMicStatus,
    setIsAnalyzing: state.setIsAnalyzing,
    setIsMockMode: state.setIsMockMode,
    setSamplesCount: state.setSamplesCount,
    setAnalysisSeconds: state.setAnalysisSeconds,
    setAudioLevel: state.setAudioLevel,
    setIsVoiceDetected: state.setIsVoiceDetected,
    setAnalysisPhase: state.setAnalysisPhase,
    setFeatures: state.setFeatures,
    setStressScore: state.setStressScore,
    setStressLevel: state.setStressLevel,
    setConfidence: state.setConfidence,
    analysisBuffer: state.analysisBuffer,
    startTimeRef: state.startTimeRef
  });

  const stopAnalysis = useCallback(() => {
    // Stop both mock and real analysis
    mockAnalysis.stopMockAnalysis();
    realAnalysis.stopRealAnalysis();
    
    // Reset all state
    state.resetState();
  }, [mockAnalysis, realAnalysis, state]);
  
  return {
    // State values
    isAnalyzing: state.isAnalyzing,
    isMockMode: state.isMockMode,
    stressScore: state.stressScore,
    stressLevel: state.stressLevel,
    confidence: state.confidence,
    features: state.features,
    micStatus: state.micStatus,
    samplesCount: state.samplesCount,
    analysisSeconds: state.analysisSeconds,
    audioLevel: state.audioLevel,
    isVoiceDetected: state.isVoiceDetected,
    analysisPhase: state.analysisPhase,
    
    // Actions
    startAnalysis: realAnalysis.startRealAnalysis,
    startMockAnalysis: mockAnalysis.startMockAnalysis,
    stopAnalysis
  };
}
