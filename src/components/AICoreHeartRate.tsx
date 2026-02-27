
import React, { useRef, useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Camera, Flashlight, HeartPulse, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { calculateHeartRate, processVideoFrame, type HeartRateSample } from "@/utils/heartRateCalculation";
import { startCameraStream, stopCameraStream } from "@/utils/cameraUtils";
import { generateMockHeartRateData, generateMockSample } from "@/utils/mockHeartRateData";
import HeartRateDisplay from "@/components/HeartRate/HeartRateDisplay";
import VideoPreview from "@/components/HeartRate/VideoPreview";
import ReadingsHistory, { type HRReading } from "@/components/HeartRate/ReadingsHistory";

const sampleRate = 30; // fps
const analysisWindow = 10; // seconds

export default function AICoreHeartRate() {
  const [isDetecting, setIsDetecting] = useState(false);
  const [isMockMode, setIsMockMode] = useState(false);
  const [currentBPM, setCurrentBPM] = useState<number | null>(null);
  const [signalQuality, setSignalQuality] = useState('');
  const [readings, setReadings] = useState<HRReading[]>([]);
  const [samples, setSamples] = useState<HeartRateSample[]>([]);
  const [detectionStart, setDetectionStart] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const { toast } = useToast();

  const startMockDetection = () => {
    setIsMockMode(true);
    setIsDetecting(true);
    setDetectionStart(Date.now());
    setSamples([]);
    
    toast({
      title: "Mock Heart Rate Detection Started",
      description: "Simulating realistic heart rate detection with HRV analysis."
    });

    const mockInterval = setInterval(() => {
      const mockData = generateMockHeartRateData();
      const { bpm, hrv, quality } = mockData;
      
      setCurrentBPM(bpm);
      setSignalQuality(quality);

      // Add mock samples for visualization
      setSamples(prev => {
        const newSample = generateMockSample(prev.length);
        return [...prev.slice(-100), newSample];
      });

      // Save reading every 4 seconds
      const now = new Date();
      const lastReading = readings[readings.length - 1];
      if (!lastReading || now.getTime() - new Date(lastReading.timestamp).getTime() > 4000) {
        setReadings(prev => [
          ...prev.slice(-9),
          { bpm, hrv, timestamp: now.toISOString(), quality }
        ]);
      }
    }, 1000);

    // Stop after 30 seconds for demo
    setTimeout(() => {
      clearInterval(mockInterval);
      if (isMockMode) {
        stopDetection();
      }
    }, 30000);
  };

  const startDetection = async () => {
    try {
      console.log("Starting camera heart rate detection...");
      
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera not supported in this browser');
      }
      
      const mediaStream = await startCameraStream();
      console.log("Camera stream obtained");
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        await videoRef.current.play();
        console.log("Video playback started");
      }

      setIsDetecting(true);
      setIsMockMode(false);
      setDetectionStart(Date.now());
      setSamples([]);
      
      toast({
        title: "Camera Heart Rate Detection Started",
        description: "Place your fingertip gently over the back camera lens."
      });
      
      processFrames();
    } catch (err) {
      console.error("Camera access error:", err);
      
      let errorMessage = "Could not access camera. Try mock mode for demonstration.";
      
      if (err instanceof Error) {
        console.error('Error details:', err.name, err.message);
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          errorMessage = "Camera permission denied. Please allow camera access and try again, or use mock mode.";
        } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
          errorMessage = "No camera found. Please ensure your device has a camera, or use mock mode.";
        } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
          errorMessage = "Camera is being used by another application. Please close other camera apps and try again, or use mock mode.";
        } else if (err.name === 'NotSupportedError') {
          errorMessage = "Camera not supported in this browser. Try using Chrome, Firefox, or Safari, or use mock mode.";
        }
      }
      
      toast({
        title: "Camera Error",
        variant: "destructive",
        description: errorMessage
      });
    }
  };

  const stopDetection = () => {
    stopCameraStream(stream);
    setStream(null);
    setIsDetecting(false);
    setIsMockMode(false);
    setCurrentBPM(null);
    setSamples([]);
    setSignalQuality('');
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setDetectionStart(null);
  };

  const processFrames = () => {
    if (!isDetecting || isMockMode) return;
    
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;
    
    const processFrame = () => {
      if (!isDetecting || isMockMode) return;
      
      const avgRed = processVideoFrame(canvas, video);
      
      setSamples(prevSamples => {
        const newSample = { timestamp: Date.now(), value: avgRed };
        const updatedSamples = [...prevSamples, newSample];
        const cutoff = Date.now() - (analysisWindow * 1000);
        const filtered = updatedSamples.filter(s => s.timestamp > cutoff);
        
        if (filtered.length > sampleRate * 5) {
          const result = calculateHeartRate(filtered, sampleRate);
          if (result) {
            setCurrentBPM(result.bpm);
            setSignalQuality(result.quality);
            
            const now = new Date();
            const lastReading = readings[readings.length - 1];
            if (!lastReading || now.getTime() - new Date(lastReading.timestamp).getTime() > 5000) {
              setReadings(prev => [
                ...prev.slice(-9),
                { bpm: result.bpm, timestamp: now.toISOString(), quality: result.quality }
              ]);
            }
          }
        }
        
        return filtered;
      });

      requestAnimationFrame(processFrame);
    };
    
    processFrame();
  };

  useEffect(() => {
    return () => stopDetection();
  }, []);

  return (
    <Card className="w-full max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HeartPulse className="h-5 w-5 text-red-600" />
          AI Heart Rate Detection
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Camera-based PPG detection or mock mode for demonstration
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertDescription>
            {isMockMode ? 
              "Mock mode: Generating realistic heart rate data for demonstration." :
              "Place your fingertip gently over the back camera lens. The flashlight will help illuminate your finger."
            }
          </AlertDescription>
        </Alert>

        <div className="space-y-2">
          <VideoPreview
            videoRef={videoRef}
            isDetecting={isDetecting}
            isMockMode={isMockMode}
          />
          
          <div className="flex gap-2">
            {!isDetecting ? (
              <>
                <Button onClick={startDetection} className="flex-1">
                  <Flashlight className="h-4 w-4 mr-2" />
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

        <HeartRateDisplay
          currentBPM={currentBPM}
          signalQuality={signalQuality}
          isMockMode={isMockMode}
          samplesCount={samples.length}
          isDetecting={isDetecting}
        />

        <ReadingsHistory readings={readings} />
        
        <canvas ref={canvasRef} className="hidden" />
      </CardContent>
    </Card>
  );
}
