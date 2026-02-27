import React, { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ScanFace } from "lucide-react";
import { useFaceMoodDetection } from "@/hooks/useFaceMoodDetection";
import { useSosAlert } from "@/hooks/useSosAlert";

export default function AICoreFaceMoodDetection() {
    const {
        isAnalyzing,
        isModelLoaded,
        currentMood,
        error,
        videoRef,
        startAnalysis,
        stopAnalysis
    } = useFaceMoodDetection();

    const { toast } = useToast();

    useEffect(() => {
        if (error) {
            toast({
                title: "Facial Recognition Error",
                description: error,
                variant: "destructive"
            });
        }
    }, [error, toast]);

    const { triggerSos } = useSosAlert();
    const HIGH_STRESS_MOODS = ['angry', 'fearful', 'disgusted'];
    useEffect(() => {
        if (currentMood && HIGH_STRESS_MOODS.includes(currentMood)) {
            triggerSos(
                `Distress detected via face camera`,
                `Detected emotion: ${currentMood}`
            );
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentMood]);

    const getMoodBadgeSettings = (mood: string) => {
        switch (mood) {
            case 'happy': return { color: "bg-green-500 text-white", label: "Happy" };
            case 'sad': return { color: "bg-blue-500 text-white", label: "Sad" };
            case 'angry': return { color: "bg-red-500 text-white", label: "Angry" };
            case 'fearful': return { color: "bg-purple-500 text-white", label: "Fearful" };
            case 'disgusted': return { color: "bg-orange-600 text-white", label: "Disgusted" };
            case 'surprised': return { color: "bg-yellow-400 text-black", label: "Surprised" };
            case 'neutral':
            default: return { color: "bg-slate-500 text-white", label: "Neutral" };
        }
    };

    return (
        <Card className="w-full max-w-xl mx-auto my-8 border-slate-800 bg-slate-950/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ScanFace className="h-5 w-5 text-violet-600" />
                    Facial Emotion Matrix
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Uses your device camera to analyze facial expressions using AI.
                    {isModelLoaded ? "" : " (Initializing Deep Learning...)"}
                </p>
            </CardHeader>
            <CardContent>
                <Alert className="bg-slate-900 border-slate-800 text-slate-300">
                    <AlertDescription className="leading-snug">
                        This tool uses your webcam and face-api to estimate your mood in real time. No video is sent over the network.{" "}
                        <Badge variant="secondary" className="bg-slate-800 text-slate-300 ml-1">Privacy-safe</Badge>
                    </AlertDescription>
                </Alert>

                <div className="flex flex-col items-center mt-6 space-y-4">
                    <div
                        style={{ width: 260, height: 180, borderRadius: 12, border: "2px solid #E5E7EB", overflow: "hidden", position: "relative" }}
                        className="bg-slate-900 flex justify-center items-center"
                    >
                        <video
                            ref={videoRef}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transform: 'scaleX(-1)',
                                display: isAnalyzing ? 'block' : 'none'
                            }}
                            autoPlay
                            playsInline
                            muted
                        />
                        {!isAnalyzing && (
                            <div className="flex flex-col items-center justify-center text-slate-500 gap-2 w-full h-full bg-slate-950">
                                <ScanFace className="h-8 w-8 opacity-50" />
                                <span className="text-xs uppercase tracking-widest font-medium">Inactive</span>
                            </div>
                        )}
                    </div>

                    {!isAnalyzing ? (
                        <Button onClick={startAnalysis} disabled={!isModelLoaded}>
                            Start Scan
                        </Button>
                    ) : (
                        <Button variant="destructive" onClick={stopAnalysis}>
                            Stop Scan
                        </Button>
                    )}

                    {error && (
                        <div className="text-red-500 text-sm">
                            {error}
                        </div>
                    )}

                    {isAnalyzing && currentMood ? (
                        <div className="w-full max-w-xs flex flex-col items-center gap-2">
                            <Badge className={getMoodBadgeSettings(currentMood.mood).color}>
                                Emotion: {getMoodBadgeSettings(currentMood.mood).label}
                            </Badge>

                            <div className="grid grid-cols-1 gap-1 w-full text-center">
                                <div className="text-sm">
                                    <b className="text-slate-300">Confidence</b>:{" "}
                                    <span className="text-slate-400 font-medium">
                                        {(currentMood.confidence * 100).toFixed(1)}%
                                    </span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        isAnalyzing && !currentMood && (
                            <div className="w-full max-w-xs flex flex-col items-center gap-2">
                                <Badge className="bg-slate-600 text-white">
                                    Detecting Emotion...
                                </Badge>
                                <div className="text-xs text-muted-foreground text-center">
                                    Ensure your face is well lit and visible to the camera.
                                </div>
                            </div>
                        )
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
