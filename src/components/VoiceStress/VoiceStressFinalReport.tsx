import React, { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useSosAlert } from "@/hooks/useSosAlert";

interface VoiceFeatures {
    f0?: number;
    jitter?: number;
    energy?: number;
    centroid?: number;
    zeroCrossing?: number;
}

interface VoiceStressFinalReportProps {
    stressLevel: string | null;
    stressScore: number | null;
    confidence: number | null;
    features: VoiceFeatures | null;
    samplesCount: number;
    analysisSeconds: number;
    isMockMode: boolean;
    onRestart: () => void;
}

const stressConfig: Record<string, { color: string; bg: string; border: string; icon: string; verdict: string; detail: string; tips: string[] }> = {
    Low: {
        color: "text-green-700",
        bg: "bg-green-50",
        border: "border-green-300",
        icon: "✅",
        verdict: "No Significant Stress Detected",
        detail: "Your voice patterns show a calm and well-regulated state. Your pitch, stability, and energy levels are within healthy ranges.",
        tips: [
            "Maintain your current relaxation routine",
            "Continue regular physical activity",
            "Keep healthy sleep habits",
        ],
    },
    Moderate: {
        color: "text-yellow-700",
        bg: "bg-yellow-50",
        border: "border-yellow-300",
        icon: "⚠️",
        verdict: "Moderate Stress Detected",
        detail: "Your voice shows mild signs of tension. This is common and manageable with simple relaxation techniques.",
        tips: [
            "Try slow, deep breathing (box breathing: 4-4-4-4)",
            "Take a 5-minute mindfulness break",
            "Reduce caffeine intake today",
            "Go for a short walk to reset",
        ],
    },
    High: {
        color: "text-orange-700",
        bg: "bg-orange-50",
        border: "border-orange-300",
        icon: "🚨",
        verdict: "High Stress Detected",
        detail: "Your voice exhibits elevated pitch instability, increased energy and jitter — clear acoustic markers of significant stress.",
        tips: [
            "Stop and practice deep breathing right now",
            "Speak with someone you trust",
            "Take a longer break if possible",
            "Consider consulting a mental health professional",
        ],
    },
    Severe: {
        color: "text-red-700",
        bg: "bg-red-50",
        border: "border-red-300",
        icon: "🆘",
        verdict: "Severe Stress Detected",
        detail: "Your vocal biomarkers indicate severe acute stress. This may be affecting your health significantly.",
        tips: [
            "Contact a healthcare provider today",
            "Reach out to a mental health helpline",
            "Avoid additional stressors immediately",
            "Focus on slow rhythmic breathing",
        ],
    },
};

export default function VoiceStressFinalReport({
    stressLevel,
    stressScore,
    confidence,
    features,
    samplesCount,
    analysisSeconds,
    isMockMode,
    onRestart,
}: VoiceStressFinalReportProps) {
    if (!stressLevel || stressScore === null || !confidence) return null;

    const cfg = stressConfig[stressLevel] ?? stressConfig["Low"];

    // SOS trigger should live in the parent; but we keep a simple useEffect here for self-contained logic.
    const { triggerSos } = useSosAlert();
    useEffect(() => {
        if (stressScore >= 70) {
            triggerSos(
                `High Voice Stress Detected (Score: ${stressScore}/100)`,
                `Level: ${stressLevel}, Confidence: ${confidence}%`
            );
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stressScore]);

    const biomarkers = [
        {
            label: "Pitch (F0)",
            value: features?.f0 !== undefined ? `${features.f0.toFixed(1)} Hz` : "—",
            status: features?.f0 !== undefined ? (features.f0 > 200 ? "Elevated 🔴" : features.f0 > 120 ? "Normal ✅" : "Low 🟡") : "—",
        },
        {
            label: "Voice Stability",
            value: features?.jitter !== undefined ? `${features.jitter.toFixed(1)}% jitter` : "—",
            status: features?.jitter !== undefined ? (features.jitter < 5 ? "Stable ✅" : features.jitter < 10 ? "Mild ⚠️" : "Unstable 🔴") : "—",
        },
        {
            label: "Voice Energy",
            value: features?.energy !== undefined ? features.energy.toFixed(3) : "—",
            status: features?.energy !== undefined ? (features.energy > 0.25 ? "High 🔴" : features.energy > 0.1 ? "Normal ✅" : "Low 🟡") : "—",
        },
        {
            label: "Spectral Quality",
            value: features?.centroid !== undefined ? features.centroid.toFixed(1) : "—",
            status: "Voice clarity index",
        },
        {
            label: "Speech Rhythm",
            value: features?.zeroCrossing !== undefined ? features.zeroCrossing.toFixed(4) : "—",
            status: features?.zeroCrossing !== undefined ? (features.zeroCrossing > 0.06 ? "Chaotic 🔴" : "Regular ✅") : "—",
        },
    ];

    return (
        <div className="space-y-5 animate-in fade-in duration-500">
            {/* Verdict Banner */}
            <div className={`rounded-lg border-2 p-5 text-center ${cfg.bg} ${cfg.border}`}>
                <div className="text-4xl mb-2">{cfg.icon}</div>
                <h2 className={`text-2xl font-bold ${cfg.color}`}>{cfg.verdict}</h2>
                <p className={`text-sm mt-2 ${cfg.color} opacity-90`}>{cfg.detail}</p>

                <div className="flex justify-center gap-4 mt-4">
                    <Badge className={`text-base px-4 py-2 ${stressScore > 60 ? "bg-red-500 text-white" : stressScore > 30 ? "bg-yellow-400 text-black" : "bg-green-500 text-white"}`}>
                        Score: {stressScore}/100
                    </Badge>
                    <Badge variant="outline" className="text-base px-4 py-2">
                        Confidence: {confidence}%
                    </Badge>
                </div>

                <div className="mt-4">
                    <Progress value={stressScore} className="h-3" />
                    <div className="flex justify-between text-xs mt-1 text-muted-foreground">
                        <span>Relaxed</span>
                        <span>Moderate</span>
                        <span>High Stress</span>
                    </div>
                </div>
            </div>

            {/* Summary */}
            <Card>
                <CardContent className="pt-5">
                    <h3 className="font-semibold text-base mb-3">📊 Analysis Summary</h3>
                    <div className="grid grid-cols-3 gap-3 text-sm text-center">
                        <div className="bg-blue-50 rounded-md p-3">
                            <div className="text-2xl font-bold text-blue-700">{analysisSeconds}s</div>
                            <div className="text-xs text-muted-foreground">Duration</div>
                        </div>
                        <div className="bg-purple-50 rounded-md p-3">
                            <div className="text-2xl font-bold text-purple-700">{samplesCount}</div>
                            <div className="text-xs text-muted-foreground">Voice Samples</div>
                        </div>
                        <div className="bg-green-50 rounded-md p-3">
                            <div className="text-2xl font-bold text-green-700">{confidence}%</div>
                            <div className="text-xs text-muted-foreground">Accuracy</div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Biomarkers */}
            {features && (
                <Card>
                    <CardContent className="pt-5">
                        <h3 className="font-semibold text-base mb-3">🔬 Vocal Biomarkers</h3>
                        <div className="space-y-2">
                            {biomarkers.map((b) => (
                                <div key={b.label} className="flex justify-between items-center text-sm border-b pb-2 last:border-b-0">
                                    <span className="font-medium text-muted-foreground">{b.label}</span>
                                    <div className="text-right">
                                        <div className="font-semibold">{b.value}</div>
                                        <div className="text-xs text-muted-foreground">{b.status}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Recommendations */}
            <Alert className={`${cfg.border} ${cfg.bg}`}>
                <AlertDescription>
                    <div className={`font-semibold mb-2 ${cfg.color}`}>💡 Recommendations</div>
                    <ul className={`text-sm space-y-1 list-disc pl-4 ${cfg.color}`}>
                        {cfg.tips.map((tip) => (
                            <li key={tip}>{tip}</li>
                        ))}
                    </ul>
                </AlertDescription>
            </Alert>

            {/* Mode tag + restart */}
            <div className="flex items-center justify-between">
                {isMockMode && (
                    <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        🎭 Simulated Data
                    </span>
                )}
                <button
                    onClick={onRestart}
                    className="ml-auto text-sm text-blue-600 hover:underline"
                >
                    ↩ Analyse Again
                </button>
            </div>
        </div>
    );
}
