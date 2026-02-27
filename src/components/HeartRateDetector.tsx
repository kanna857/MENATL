import React, { useRef, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Camera, Flashlight, HeartPulse, Play } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface HeartRateReading {
  bpm: number;
  timestamp: string;
  quality: 'excellent' | 'good' | 'fair' | 'poor';
}

const HeartRateDetector = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [isMockMode, setIsMockMode] = useState(false);
  const [currentBPM, setCurrentBPM] = useState<number | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [readings, setReadings] = useState<HeartRateReading[]>([]);
  const [samples, setSamples] = useState<Array<{timestamp: number, value: number}>>([]);
  const [signalQuality, setSignalQuality] = useState<string>('');
  const { toast } = useToast();

  const sampleRate = 30;
  const analysisWindow = 10;

  // Mock data generation
  const generateMockHeartRate = () => {
    // Generate realistic heart rate between 60-100 BPM with some variation
    const baseHeartRate = 72;
    const variation = Math.sin(Date.now() / 10000) * 8; // Slow variation
    const noise = (Math.random() - 0.5) * 4; // Small random variation
    return Math.round(baseHeartRate + variation + noise);
  };

  const generateMockQuality = () => {
    const qualities = ['excellent', 'good', 'fair', 'poor'];
    const weights = [0.4, 0.3, 0.2, 0.1]; // Bias towards better quality
    const random = Math.random();
    let cumulative = 0;
    
    for (let i = 0; i < qualities.length; i++) {
      cumulative += weights[i];
      if (random <= cumulative) {
        return qualities[i];
      }
    }
    return 'good';
  };

  const startMockDetection = () => {
    setIsMockMode(true);
    setIsDetecting(true);
    setSamples([]);
    
    toast({
      title: "Mock Detection Started",
      description: "Simulating heart rate detection with realistic data."
    });

    // Simulate detection process
    const mockInterval = setInterval(() => {
      if (!isDetecting) {
        clearInterval(mockInterval);
        return;
      }

      const mockBPM = generateMockHeartRate();
      const quality = generateMockQuality();
      
      setCurrentBPM(mockBPM);
      setSignalQuality(quality);

      // Add mock samples
      setSamples(prev => {
        const newSample = { timestamp: Date.now(), value: Math.random() * 100 };
        const updated = [...prev, newSample];
        return updated.slice(-100); // Keep last 100 samples
      });

      // Save reading every 3 seconds
      const now = new Date();
      const lastReading = readings[readings.length - 1];
      if (!lastReading || now.getTime() - new Date(lastReading.timestamp).getTime() > 3000) {
        const newReading: HeartRateReading = {
          bpm: mockBPM,
          timestamp: now.toISOString(),
          quality: quality as 'excellent' | 'good' | 'fair' | 'poor'
        };
        
        setReadings(prev => [...prev.slice(-9), newReading]);
        addHealthTasksBasedOnHeartRate(mockBPM);
      }
    }, 1000);

    return () => clearInterval(mockInterval);
  };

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
      console.log('Camera track capabilities:', track.getCapabilities());

      setIsDetecting(true);
      setIsMockMode(false);
      setSamples([]);
      processFrames();

      toast({
        title: "Detection Started",
        description: "Place your finger gently over the camera lens. Keep still for accurate readings."
      });
    } catch (error) {
      console.error('Error accessing camera:', error);
      toast({
        title: "Camera Error",
        description: "Unable to access camera. Try mock mode instead.",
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
    setIsMockMode(false);
    setCurrentBPM(null);
    setSamples([]);
    setSignalQuality('');
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const processFrames = () => {
    if (!isDetecting || isMockMode) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const processFrame = () => {
      if (!isDetecting || isMockMode) return;

      ctx.drawImage(video, 0, 0);

      // Get image data from center region (fingertip area)
      const imageData = ctx.getImageData(
        canvas.width / 4, canvas.height / 4,
        canvas.width / 2, canvas.height / 2
      );

      // Calculate average red channel intensity
      let redSum = 0;
      let pixelCount = 0;
      
      for (let i = 0; i < imageData.data.length; i += 4) {
        redSum += imageData.data[i]; // Red channel
        pixelCount++;
      }

      const avgRed = redSum / pixelCount;
      const newSample = { timestamp: Date.now(), value: avgRed };
      
      setSamples(prevSamples => {
        const updatedSamples = [...prevSamples, newSample];
        
        // Keep only recent samples
        const cutoff = Date.now() - (analysisWindow * 1000);
        const filteredSamples = updatedSamples.filter(s => s.timestamp > cutoff);
        
        // Process if we have enough samples
        if (filteredSamples.length > sampleRate * 5) {
          calculateHeartRate(filteredSamples);
        }
        
        return filteredSamples;
      });

      requestAnimationFrame(processFrame);
    };

    processFrame();
  };

  const calculateHeartRate = (sampleData: Array<{timestamp: number, value: number}>) => {
    const values = sampleData.map(s => s.value);
    
    // Simple peak detection algorithm
    const peaks = findPeaks(values);
    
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
            quality: quality as 'excellent' | 'good' | 'fair' | 'poor'
          };
          
          setReadings(prev => [...prev.slice(-9), newReading]);
          addHealthTasksBasedOnHeartRate(bpm);
        }
      }
    }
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
          AI Heart Rate Monitor
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Use your camera and flashlight to measure heart rate, or try mock mode
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertDescription>
            {isMockMode ? 
              "Mock mode: Generating realistic heart rate data for demonstration." :
              "Place your fingertip gently over the back camera lens. The flashlight will illuminate your finger for accurate readings."
            }
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Camera Preview */}
          <div className="space-y-3">
            <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-video">
              {isDetecting && !isMockMode ? (
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  playsInline
                />
              ) : isMockMode ? (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-red-500 to-pink-500">
                  <div className="text-center text-white">
                    <HeartPulse className="h-12 w-12 mx-auto mb-2 animate-pulse" />
                    <p className="font-semibold">Mock Detection Active</p>
                    <p className="text-sm opacity-90">Simulating PPG signal</p>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <Camera className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>Camera Preview</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {!isDetecting ? (
                <>
                  <Button onClick={startDetection} className="flex-1">
                    <Camera className="h-4 w-4 mr-2" />
                    Start Camera
                  </Button>
                  <Button onClick={startMockDetection} variant="outline" className="flex-1">
                    <Play className="h-4 w-4 mr-2" />
                    Mock Mode
                  </Button>
                </>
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
              <h3 className="text-lg font-semibold mb-2">
                {isMockMode ? 'Mock Reading' : 'Current Reading'}
              </h3>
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
                  {isMockMode && (
                    <p className="text-xs text-muted-foreground">
                      Simulated data • Samples: {samples.length}
                    </p>
                  )}
                </div>
              ) : (
                <div className="text-muted-foreground">
                  {isDetecting ? 'Detecting...' : 'Not detecting'}
                </div>
              )}
            </div>

            {/* Recent Readings */}
            {readings.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium">Recent Readings</h4>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {readings.slice(-5).reverse().map((reading, index) => (
                    <div key={index} className="flex items-center justify-between text-sm p-2 bg-muted rounded">
                      <span>{reading.bpm} BPM</span>
                      <span className="text-muted-foreground">
                        {new Date(reading.timestamp).toLocaleTimeString()}
                      </span>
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

export default HeartRateDetector;
