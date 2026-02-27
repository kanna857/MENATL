
export interface MockHeartRateData {
  bpm: number;
  hrv: number;
  quality: string;
}

export const generateMockHeartRateData = (): MockHeartRateData => {
  const baseHeartRate = 75;
  const timeVariation = Math.sin(Date.now() / 20000) * 12;
  const heartbeatVariation = Math.sin(Date.now() / 800) * 3;
  const noise = (Math.random() - 0.5) * 2;
  
  const bpm = Math.round(Math.max(50, Math.min(120, baseHeartRate + timeVariation + heartbeatVariation + noise)));
  const hrv = Math.round(25 + Math.random() * 35);
  
  const variance = Math.abs(timeVariation) + Math.abs(noise);
  let quality: string;
  if (variance < 3) quality = 'excellent';
  else if (variance < 6) quality = 'good';
  else if (variance < 10) quality = 'fair';
  else quality = 'poor';

  return { bpm, hrv, quality };
};

export const generateMockSample = (sampleCount: number) => ({
  timestamp: Date.now(),
  value: 128 + Math.sin(sampleCount * 0.3) * 30 + Math.random() * 10
});
