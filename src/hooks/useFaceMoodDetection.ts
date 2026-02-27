import { useState, useEffect, useRef, useCallback } from 'react';
import * as faceapi from '@vladmandic/face-api';

export type Mood = 'happy' | 'sad' | 'angry' | 'fearful' | 'disgusted' | 'surprised' | 'neutral';

interface MoodDetectionResult {
    mood: Mood;
    confidence: number;
}

export function useFaceMoodDetection() {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isModelLoaded, setIsModelLoaded] = useState(false);
    const [currentMood, setCurrentMood] = useState<MoodDetectionResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const detectionIntervalRef = useRef<number | null>(null);

    // Load models on mount
    useEffect(() => {
        let isMounted = true;
        const loadModels = async () => {
            try {
                // Use jsdelivr CDN which is more reliable for directory paths
                const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';

                await Promise.all([
                    faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                    faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
                ]);

                if (isMounted) {
                    setIsModelLoaded(true);
                }
            } catch (err) {
                console.error("Error loading face-api models:", err);
                if (isMounted) {
                    setError("Failed to load facial recognition models. Please check your internet connection.");
                }
            }
        };

        loadModels();

        // Cleanup function
        return () => {
            isMounted = false;
            stopAnalysis();
        };
    }, []);

    const getTopEmotion = (expressions: faceapi.FaceExpressions): MoodDetectionResult => {
        const sorted = Object.entries(expressions).sort((a, b) => b[1] - a[1]);
        const topEmotion = sorted[0];
        return {
            mood: topEmotion[0] as Mood,
            confidence: topEmotion[1]
        };
    };

    const handleVideoPlay = useCallback(() => {
        if (!videoRef.current || !isModelLoaded) return;

        // Clear any existing interval
        if (detectionIntervalRef.current) {
            clearInterval(detectionIntervalRef.current);
        }

        const video = videoRef.current;

        // Set continuous detection
        detectionIntervalRef.current = window.setInterval(async () => {
            if (video.paused || video.ended) return;

            try {
                const detection = await faceapi
                    .detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
                    .withFaceExpressions();

                if (detection) {
                    const result = getTopEmotion(detection.expressions);
                    setCurrentMood(result);
                }
            } catch (err) {
                console.error("Detection error:", err);
            }
        }, 500); // 500ms detection interval for performance
    }, [isModelLoaded]);

    const startAnalysis = async () => {
        setError(null);
        setCurrentMood(null);

        if (!isModelLoaded) {
            setError("Models are still loading. Please wait.");
            return;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user' },
                audio: false
            });

            streamRef.current = stream;

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.onloadedmetadata = () => {
                    videoRef.current?.play();
                    setIsAnalyzing(true);
                    handleVideoPlay();
                };
            }
        } catch (err: any) {
            console.error("Error accessing camera:", err);
            setError("Could not access the camera. Please ensure permissions are granted.");
            setIsAnalyzing(false);
        }
    };

    const stopAnalysis = useCallback(() => {
        if (detectionIntervalRef.current) {
            clearInterval(detectionIntervalRef.current);
            detectionIntervalRef.current = null;
        }

        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }

        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }

        setIsAnalyzing(false);
    }, []);

    return {
        isAnalyzing,
        isModelLoaded,
        currentMood,
        error,
        videoRef,
        canvasRef,
        startAnalysis,
        stopAnalysis
    };
}
