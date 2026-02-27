import { useRef, useCallback } from "react";
import {
  VoiceFeatures,
  calculateF0Enhanced,
  calculateJitterEnhanced,
  calculateSpectralCentroidEnhanced,
  calculateEnergyEnhanced,
  calculateZeroCrossingRate,
  calculateStressScore,
  categorizeStressLevel,
  enhancedBaseline
} from "@/utils/voiceStressAnalysis";

interface RealAnalysisProps {
  isAnalyzing: boolean;
  isMockMode: boolean;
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

export function useRealVoiceAnalysis(props: RealAnalysisProps) {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef(0);

  const analyzeFrame = useCallback(() => {
    if (!analyserRef.current || !props.startTimeRef.current) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const frequencyData = new Uint8Array(bufferLength);
    const timeData = new Uint8Array(bufferLength);

    analyserRef.current.getByteFrequencyData(frequencyData);
    analyserRef.current.getByteTimeDomainData(timeData);

    // Calculate real-time audio level for visualization
    const avgAmplitude = timeData.reduce((sum, value) => sum + Math.abs(value - 128), 0) / timeData.length;
    const normalizedLevel = Math.min(100, (avgAmplitude / 50) * 100);
    props.setAudioLevel(normalizedLevel);

    // Update analysis time
    const currentSeconds = Math.floor((Date.now() - props.startTimeRef.current) / 1000);
    props.setAnalysisSeconds(currentSeconds);

    if (currentSeconds >= 15) {
      props.setAnalysisPhase("complete");

      // Auto-stop mic capture
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(console.error);
        audioCtxRef.current = null;
      }
      analyserRef.current = null;
      return;
    }

    // Check if there's actual voice input
    const voiceThreshold = 3; // Lowered threshold for better voice detection without shouting
    const isVoice = avgAmplitude > voiceThreshold;
    props.setIsVoiceDetected(isVoice);

    if (isVoice) {
      console.log('Voice detected, amplitude:', avgAmplitude);
      // Set phase to analyzing once we start getting voice data (bypassing stale string closure)
      if (props.analysisBuffer.current.length < 25) {
        props.setAnalysisPhase("analyzing");
      }

      props.setSamplesCount(count => count + 1);

      // Enhanced feature extraction
      const f0 = calculateF0Enhanced(frequencyData);
      const jitter = calculateJitterEnhanced(frequencyData);
      const energy = calculateEnergyEnhanced(frequencyData);
      const centroid = calculateSpectralCentroidEnhanced(frequencyData);
      const zeroCrossing = calculateZeroCrossingRate(timeData);

      const currentFeatures = { f0, jitter, energy, centroid, zeroCrossing };
      props.setFeatures(currentFeatures);

      // Add to analysis buffer for temporal smoothing
      const currentScore = calculateStressScore(currentFeatures, enhancedBaseline);
      props.analysisBuffer.current.push(currentScore);

      // Keep only recent samples (about 3 seconds worth)
      if (props.analysisBuffer.current.length > 30) {
        props.analysisBuffer.current.shift();
      }

      // Calculate smoothed stress score with progressive confidence
      if (props.analysisBuffer.current.length > 3) {
        const smoothedScore = props.analysisBuffer.current.reduce((a, b) => a + b, 0) / props.analysisBuffer.current.length;
        const finalScore = Math.round(smoothedScore);
        const level = categorizeStressLevel(finalScore);

        // Progressive confidence building
        const baseConfidence = 30;
        const sampleBonus = Math.min(60, props.analysisBuffer.current.length * 2);
        const timeBonus = Math.min(15, currentSeconds * 0.5);
        const conf = Math.min(95, baseConfidence + sampleBonus + timeBonus);

        props.setStressScore(finalScore);
        props.setStressLevel(level);
        props.setConfidence(conf);

        // Set phase to complete after sufficient analysis
        if (props.analysisBuffer.current.length > 25 && conf > 80) {
          props.setAnalysisPhase("complete");
        }
      }
    }

    rafRef.current = requestAnimationFrame(analyzeFrame);
  }, [props]);

  const startRealAnalysis = useCallback(async () => {
    try {
      console.log('Starting real voice analysis...');

      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Microphone not supported in this browser');
      }

      props.setMicStatus("on");
      props.setIsAnalyzing(true);
      props.setIsMockMode(false);
      props.setSamplesCount(0);
      props.setAnalysisSeconds(0);
      props.setAudioLevel(0);
      props.setIsVoiceDetected(false);
      props.setAnalysisPhase("starting");
      props.analysisBuffer.current = [];
      props.startTimeRef.current = Date.now();

      console.log('Requesting microphone access...');

      const mediaPromise = navigator.mediaDevices.getUserMedia({
        audio: true // Fallback to safe defaults to prevent browser rejection
      });

      const timeoutPromise = new Promise<MediaStream>((_, reject) => {
        setTimeout(() => reject(new Error('PermissionTimeout')), 15000);
      });

      const stream = await Promise.race([mediaPromise, timeoutPromise]);

      console.log('Microphone access granted. Stream:', stream.id);
      mediaStreamRef.current = stream;

      // @ts-expect-error - Fallback for older browsers like Safari that use webkitAudioContext
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioContext = new AudioCtx({ sampleRate: 16000 });
      console.log('AudioContext created. Initial state:', audioContext.state);

      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();

      // Enhanced analyser settings
      analyser.fftSize = 4096;
      analyser.smoothingTimeConstant = 0.3;
      analyser.minDecibels = -90;
      analyser.maxDecibels = -10;

      source.connect(analyser);

      audioCtxRef.current = audioContext;
      analyserRef.current = analyser;

      // Explicitly resume audio context (crucial for dealing with browser autoplay policies)
      if (audioContext.state === 'suspended') {
        await audioContext.resume();
      }

      console.log('Audio analysis setup complete');

      // Set phase to listening after setup
      setTimeout(() => props.setAnalysisPhase("listening"), 500);

      analyzeFrame();

    } catch (error) {
      console.error('Microphone access error:', error);

      let errorMessage = 'Failed to access microphone';

      if (error instanceof Error) {
        console.error('Error details:', error.name, error.message);
        if (error.message === 'PermissionTimeout') {
          errorMessage = 'Microphone request timed out. Please look for the browser popup to click "Allow", or check your Windows Privacy settings.';
        } else if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
          errorMessage = 'Microphone permission denied. Please allow microphone access and try again.';
        } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
          errorMessage = 'No microphone found. Please ensure your device has a microphone.';
        } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
          errorMessage = 'Microphone is being used by another application. Please close other apps using the microphone.';
        } else if (error.name === 'NotSupportedError') {
          errorMessage = 'Microphone not supported in this browser. Try using Chrome, Firefox, or Safari.';
        }
      }

      props.setMicStatus("error");
      props.setIsAnalyzing(false);
      props.setAnalysisPhase("starting");

      // Show error to user via toast or other means - we'll dispatch a custom event
      window.dispatchEvent(new CustomEvent('voiceAnalysisError', {
        detail: { message: errorMessage }
      }));
    }
  }, [props, analyzeFrame]);

  const stopRealAnalysis = useCallback(() => {
    // Cleanup real analysis
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }

    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    analyserRef.current = null;
  }, []);

  return {
    startRealAnalysis,
    stopRealAnalysis
  };
}
