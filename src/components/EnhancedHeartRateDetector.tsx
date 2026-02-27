import React, { useRef, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Camera, HeartPulse, Activity } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface HeartRateReading {
  bpm: number;
  timestamp: string;
  quality: 'excellent' | 'good' | 'fair' | 'poor';
  method: 'camera_ppg';
}

interface PPGSample {
  timestamp: number;
  value: number;
}

const EnhancedHeartRateDetector = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [currentBPM, setCurrentBPM] = useState<number | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [readings, setReadings] = useState<HeartRateReading[]>([]);
  const [samples, setSamples] = useState<PPGSample[]>([]);
  const [signalQuality, setSignalQuality] = useState<string>('');
  const { toast } = useToast();

  // PPG Algorithm Configuration
  const sampleRate = 30; // fps
  const analysisWindow = 10; // seconds
  const minSamples = sampleRate * 5; // minimum samples needed

  const startDetection = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 640 },
          height: { ideal: 480 }
        }
      });

      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        await videoRef.current.play();
      }

      // Try to enable flashlight
      const track = mediaStream.getVideoTracks()[0];
      const capabilities = track.getCapabilities();
      console.log('Camera capabilities:', capabilities);
      
      if ('torch' in capabilities) {
        try {
          await track.applyConstraints({
            advanced: [{ torch: true } as any]
          });
          console.log('Flashlight enabled');
        } catch (error) {
          console.log('Could not enable flashlight:', error);
        }
      }

      setIsDetecting(true);
      setSamples([]);
      processFrames();

      toast({
        title: "PPG Detection Started",
        description: "Place your finger gently over the camera lens. Keep still for accurate readings."
      });
    } catch (error) {
      console.error('Error accessing camera:', error);
      toast({
        title: "Camera Error",
        description: "Unable to access camera. Please check permissions.",
        variant: "destructive"
      });
    }
  };

  const stopDetection = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsDetecting(false);
    setCurrentBPM(null);
    setSamples([]);
    setSignalQuality('');
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const processFrames = () => {
    if (!isDetecting) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const processFrame = () => {
      if (!isDetecting) return;

      ctx.drawImage(video, 0, 0);

      // Get image data from center region (fingertip area)
      const imageData = ctx.getImageData(
        canvas.width / 4, canvas.height / 4,
        canvas.width / 2, canvas.height / 2
      );

      // Calculate average red channel intensity
      let redSum = 0;
      for (let i = 0; i < imageData.data.length; i += 4) {
        redSum += imageData.data[i]; // Red channel
      }

      const avgRed = redSum / (imageData.data.length / 4);
      const newSample: PPGSample = { timestamp: Date.now(), value: avgRed };
      
      setSamples(prevSamples => {
        const updatedSamples = [...prevSamples, newSample];
        
        // Keep only recent samples
        const cutoff = Date.now() - (analysisWindow * 1000);
        const filteredSamples = updatedSamples.filter(s => s.timestamp > cutoff);
        
        // Process if we have enough samples
        if (filteredSamples.length > minSamples) {
          calculateHeartRate(filteredSamples);
        }
        
        return filteredSamples;
      });

      requestAnimationFrame(processFrame);
    };

    processFrame();
  };

  const calculateHeartRate = (sampleData: PPGSample[]) => {
    const values = sampleData.map(s => s.value);
    
    // Apply bandpass filter (0.5-4 Hz for heart rate)
    const filtered = bandpassFilter(values);
    
    // Find peaks using derivative and threshold
    const peaks = findPeaks(filtered);
    
    // Calculate BPM from peak intervals
    if (peaks.length > 2) {
      const intervals = [];
      for (let i = 1; i < peaks.length; i++) {
        intervals.push(peaks[i] - peaks[i-1]);
      }
      
      const avgInterval = intervals.reduce((a, b) => a + b) / intervals.length;
      const bpm = Math.round(60000 / (avgInterval * (1000/sampleRate)));
      
      // Validate BPM range
      if (bpm >= 40 && bpm <= 200) {
        setCurrentBPM(bpm);
        
        const quality = assessSignalQuality(values);
        setSignalQuality(quality);
        
        // Save reading every 5 seconds
        const now = new Date();
        const lastReading = readings[readings.length - 1];
        if (!lastReading || now.getTime() - new Date(lastReading.timestamp).getTime() > 5000) {
          const newReading: HeartRateReading = {
            bpm,
            timestamp: now.toISOString(),
            quality: quality as 'excellent' | 'good' | 'fair' | 'poor',
            method: 'camera_ppg'
          };
          
          setReadings(prev => [...prev.slice(-9), newReading]);
          onHeartRateDetected(bpm, quality);
        }
      }
    }
  };

  const bandpassFilter = (data: number[]) => {
    // Simple moving average filter for demonstration
    const filtered = [];
    const windowSize = 5;
    
    for (let i = 0; i < data.length; i++) {
      let sum = 0;
      let count = 0;
      
      for (let j = Math.max(0, i - windowSize); j <= Math.min(data.length - 1, i + windowSize); j++) {
        sum += data[j];
        count++;
      }
      
      filtered.push(sum / count);
    }
    
    return filtered;
  };

  const findPeaks = (data: number[]) => {
    const peaks = [];
    const threshold = Math.max(...data) * 0.6;
    
    for (let i = 1; i < data.length - 1; i++) {
      if (data[i] > threshold && data[i] > data[i-1] && data[i] > data[i+1]) {
        peaks.push(i);
      }
    }
    
    return peaks;
  };

  const assessSignalQuality = (values: number[]) => {
    const variance = calculateVariance(values);
    const mean = values.reduce((a, b) => a + b) / values.length;
    const snr = mean / Math.sqrt(variance);
    
    if (snr > 10) return 'excellent';
    if (snr > 5) return 'good';
    if (snr > 2) return 'fair';
    return 'poor';
  };

  const calculateVariance = (values: number[]) => {
    const mean = values.reduce((a, b) => a + b) / values.length;
    return values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / values.length;
  };

  const onHeartRateDetected = (bpm: number, quality: string) => {
    const healthData = {
      type: 'heart_rate',
      value: bpm,
      timestamp: new Date().toISOString(),
      method: 'camera_ppg',
      quality
    };
    
    // Dispatch event for health correlation
    const event = new CustomEvent('heartRateDetected', { detail: healthData });
    window.dispatchEvent(event);
    
    // Add health tasks based on heart rate
    addHealthTasksBasedOnHeartRate(bpm);
  };

  const addHealthTasksBasedOnHeartRate = (bpm: number) => {
    let task = '';
    
    if (bpm > 100) {
      task = 'Practice relaxation exercises - elevated heart rate detected';
    } else if (bpm < 60) {
      task = 'Monitor resting heart rate - consider light exercise';
    } else {
      task = `Heart rate normal (${bpm} BPM) - maintain current activity level`;
    }
    
    // Dispatch event to add to todo list
    const event = new CustomEvent('goalAdded', { 
      detail: { goal: task, category: 'wellness' } 
    });
    window.dispatchEvent(event);
  };

  const getQualityColor = (quality: string) => {
    const colors = {
      'excellent': 'bg-green-500',
      'good': 'bg-blue-500',
      'fair': 'bg-yellow-500',
      'poor': 'bg-red-500'
    };
    return colors[quality as keyof typeof colors] || 'bg-gray-500';
  };

  const getHeartRateCategory = (bpm: number) => {
    if (bpm < 60) return { category: 'Low', color: 'bg-blue-500' };
    if (bpm > 100) return { category: 'High', color: 'bg-red-500' };
    return { category: 'Normal', color: 'bg-green-500' };
  };

  useEffect(() => {
    return () => {
      stopDetection();
    };
  }, []);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HeartPulse className="h-5 w-5" />
          Enhanced PPG Heart Rate Monitor
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Advanced photoplethysmography using camera and flashlight
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertDescription>
            Place your fingertip gently over the back camera lens. The flashlight will illuminate your finger for PPG signal detection.
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Camera Preview */}
          <div className="space-y-3">
            <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-video">
              {isDetecting ? (
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  playsInline
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <Camera className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>PPG Camera Preview</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {!isDetecting ? (
                <Button onClick={startDetection} className="flex-1">
                  <Activity className="h-4 w-4 mr-2" />
                  Start PPG Detection
                </Button>
              ) : (
                <Button onClick={stopDetection} variant="outline" className="flex-1">
                  Stop Detection
                </Button>
              )}
            </div>
          </div>

          {/* Results */}
          <div className="space-y-3">
            <div className="text-center p-4 bg-primary/10 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">PPG Reading</h3>
              {currentBPM ? (
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">{currentBPM} BPM</div>
                  <div className="flex items-center justify-center gap-2">
                    <Badge className={getHeartRateCategory(currentBPM).color}>
                      {getHeartRateCategory(currentBPM).category}
                    </Badge>
                    {signalQuality && (
                      <Badge className={getQualityColor(signalQuality)}>
                        {signalQuality}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Samples: {samples.length} | Method: Camera PPG
                  </p>
                </div>
              ) : (
                <div className="text-muted-foreground">
                  {isDetecting ? 'Analyzing PPG signal...' : 'Not detecting'}
                </div>
              )}
            </div>

            {/* Recent Readings */}
            {readings.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium">Recent PPG Readings</h4>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {readings.slice(-5).reverse().map((reading, index) => (
                    <div key={index} className="flex items-center justify-between text-sm p-2 bg-muted rounded">
                      <span>{reading.bpm} BPM</span>
                      <div className="flex items-center gap-2">
                        <Badge className={getQualityColor(reading.quality)}>
                          {reading.quality}
                        </Badge>
                        <span className="text-muted-foreground">
                          {new Date(reading.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <canvas ref={canvasRef} className="hidden" />
      </CardContent>
    </Card>
  );
};

export default EnhancedHeartRateDetector;
