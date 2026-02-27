
export interface HeartRateSample {
  timestamp: number;
  value: number;
}

export interface HeartRateResult {
  bpm: number;
  quality: string;
}

export const calculateHeartRate = (
  sampleData: HeartRateSample[],
  sampleRate: number = 30
): HeartRateResult | null => {
  const values = sampleData.map(s => s.value);
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const detrended = values.map(v => v - mean);
  
  // Simple peak detection
  const peaks = [];
  const threshold = Math.max(...detrended) * 0.5;
  
  for (let i = 1; i < detrended.length - 1; i++) {
    if (detrended[i] > threshold && 
        detrended[i] > detrended[i-1] && 
        detrended[i] > detrended[i+1]) {
      peaks.push(i);
    }
  }

  if (peaks.length > 2) {
    const intervals = [];
    for (let i = 1; i < peaks.length; i++) {
      intervals.push((peaks[i] - peaks[i-1]) * (1000/sampleRate));
    }
    
    const avgInterval = intervals.reduce((a, b) => a + b) / intervals.length;
    const bpm = Math.round(60000 / avgInterval);
    
    if (bpm >= 40 && bpm <= 200) {
      const quality = bpm > 100 ? "elevated" : bpm < 60 ? "low" : "normal";
      return { bpm, quality };
    }
  }

  return null;
};

export const processVideoFrame = (
  canvas: HTMLCanvasElement,
  video: HTMLVideoElement
): number => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return 0;
  
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  
  ctx.drawImage(video, 0, 0);
  const imageData = ctx.getImageData(
    canvas.width / 4, canvas.height / 4,
    canvas.width / 2, canvas.height / 2
  );

  // Calculate average red channel intensity
  let redSum = 0;
  for (let i = 0; i < imageData.data.length; i += 4) {
    redSum += imageData.data[i];
  }
  return redSum / (imageData.data.length / 4);
};
