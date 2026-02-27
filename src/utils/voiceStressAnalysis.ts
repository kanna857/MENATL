
// Enhanced feature extraction utilities for voice stress analysis

export interface VoiceFeatures {
  f0: number;
  jitter: number;
  energy: number;
  centroid: number;
  zeroCrossing: number;
}

export function calculateF0Enhanced(data: Uint8Array, sampleRate: number = 16000) {
  // Find the main peak in the frequency domain
  let maxAmplitude = 0;
  let peakIndex = 0;

  // Focus on human voice range (80-400 Hz)
  const minIndex = Math.floor((80 * data.length * 2) / sampleRate);
  const maxIndex = Math.floor((400 * data.length * 2) / sampleRate);

  for (let i = minIndex; i < Math.min(maxIndex, data.length); i++) {
    if (data[i] > maxAmplitude) {
      maxAmplitude = data[i];
      peakIndex = i;
    }
  }

  // Convert bin index to Hz
  return (peakIndex * sampleRate) / (data.length * 2);
}

export function calculateJitterEnhanced(data: Uint8Array) {
  if (data.length < 2) return 0;

  // Calculate coefficient of variation for frequency bins
  let sum = 0;
  let sumSquares = 0;
  let validSamples = 0;

  // Only consider bins with significant energy
  const threshold = Math.max(...data) * 0.1;

  for (let i = 1; i < data.length; i++) {
    if (data[i] > threshold) {
      const diff = Math.abs(data[i] - data[i - 1]);
      sum += diff;
      sumSquares += diff * diff;
      validSamples++;
    }
  }

  if (validSamples === 0) return 0;

  const mean = sum / validSamples;
  const variance = (sumSquares / validSamples) - (mean * mean);
  const stdDev = Math.sqrt(Math.max(0, variance));

  return mean > 0 ? (stdDev / mean) * 100 : 0; // Coefficient of variation as percentage
}

export function calculateSpectralCentroidEnhanced(data: Uint8Array) {
  let numerator = 0;
  let denominator = 0;

  // Weight by frequency and amplitude
  for (let i = 0; i < data.length; i++) {
    const amplitude = data[i];
    const frequency = i; // Bin index as frequency weight
    numerator += frequency * amplitude * amplitude; // Square for energy weighting
    denominator += amplitude * amplitude;
  }

  return denominator > 0 ? numerator / denominator : 0;
}

export function calculateEnergyEnhanced(data: Uint8Array) {
  // Calculate RMS energy
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += (data[i] / 255) * (data[i] / 255);
  }
  return Math.sqrt(sum / data.length);
}

export function calculateZeroCrossingRate(timeData: Uint8Array) {
  let crossings = 0;
  const centerLine = 128; // Middle value for Uint8Array

  for (let i = 1; i < timeData.length; i++) {
    if ((timeData[i - 1] < centerLine && timeData[i] >= centerLine) ||
      (timeData[i - 1] >= centerLine && timeData[i] < centerLine)) {
      crossings++;
    }
  }

  return crossings / timeData.length;
}

export function calculateStressScore(features: VoiceFeatures, baseline: VoiceFeatures) {
  // More sophisticated stress calculation
  const pitchDeviation = Math.abs(features.f0 - baseline.f0) / baseline.f0;
  const jitterIncrease = Math.max(0, (features.jitter - baseline.jitter) / baseline.jitter);
  const energyDeviation = Math.abs(features.energy - baseline.energy) / baseline.energy;
  const spectralShift = Math.abs(features.centroid - baseline.centroid) / baseline.centroid;
  const voiceQuality = features.zeroCrossing > baseline.zeroCrossing ? 1 : 0;

  // Weighted combination of stress indicators
  let stressScore = 0;
  stressScore += pitchDeviation * 25; // High pitch under stress
  stressScore += jitterIncrease * 30; // Voice tremor/instability
  stressScore += energyDeviation * 15; // Energy changes
  stressScore += spectralShift * 20; // Spectral changes
  stressScore += voiceQuality * 10; // Voice quality degradation

  // Apply sigmoid function to normalize to 0-100
  const sigmoid = (x: number) => 100 / (1 + Math.exp(-x / 20 + 2));
  return Math.round(sigmoid(stressScore));
}

export function categorizeStressLevel(score: number) {
  if (score >= 70) return "High";
  if (score >= 40) return "Moderate";
  return "Low";
}

// Enhanced baseline values based on research
export const enhancedBaseline = {
  f0: 140, // Average fundamental frequency
  jitter: 8, // Typical jitter percentage
  energy: 0.15, // Average RMS energy
  centroid: 45, // Spectral centroid
  zeroCrossing: 0.05 // Zero crossing rate
};
