
import React, { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUp, ArrowDown } from "lucide-react";
import * as posenet from "@tensorflow-models/posenet";
import "@tensorflow/tfjs"; // must be imported for posenet

type PostureSummary = {
  status: "Good" | "Fair" | "Poor";
  headAngle: number | null;
  shoulderAlignment: number | null;
  advice: string[];
};

export default function AICorePostureMonitoring() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [monitoring, setMonitoring] = useState(false);
  const [summary, setSummary] = useState<PostureSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [streamSupported, setStreamSupported] = useState(true);

  // Utility: Get keypoint by name
  function getKeypoint(keypoints: any[], name: string) {
    return keypoints.find((k) => k.part === name);
  }

  // Calculates how far the head (nose) is forward from shoulder line (angle)
  function calcHeadForward(nose: any, leftShoulder: any, rightShoulder: any) {
    if (!nose || !leftShoulder || !rightShoulder) return null;
    const midX = (leftShoulder.position.x + rightShoulder.position.x) / 2;
    const midY = (leftShoulder.position.y + rightShoulder.position.y) / 2;
    const deltaX = nose.position.x - midX;
    const deltaY = nose.position.y - midY;
    return Math.abs(Math.atan2(deltaX, deltaY) * (180 / Math.PI));
  }

  // Calculates whether shoulders are aligned (difference in y coordinates)
  function calcShoulderAlignment(leftShoulder: any, rightShoulder: any) {
    if (!leftShoulder || !rightShoulder) return null;
    return Math.abs(leftShoulder.position.y - rightShoulder.position.y);
  }

  // Get advice based on posture analysis
  function getAdvice(headAngle: number|null, shoulderAlign: number|null) {
    const advice: string[] = [];
    if (headAngle !== null) {
      if (headAngle > 15) advice.push("Try a chin tuck—align your head over your shoulders.");
      else if (headAngle > 8) advice.push("Minor forward head detected: do a quick neck stretch.");
    }
    if (shoulderAlign !== null && shoulderAlign > 18)
      advice.push("Check your shoulders—one side seems higher, squeeze blades together.");
    advice.push("Remember to take standing/walking breaks regularly!");
    return advice;
  }

  // Decide posture summary
  function summarize(headAngle: number|null, shoulderAlign: number|null): PostureSummary {
    if (headAngle == null || shoulderAlign == null)
      return { status: "Poor", headAngle, shoulderAlignment: shoulderAlign, advice: ["Ensure your face and shoulders are visible to camera."] };
    let score = 1;
    if (headAngle > 15) score -= 0.5;
    else if (headAngle > 8) score -= 0.2;
    if (shoulderAlign > 18) score -= 0.3;
    else if (shoulderAlign > 10) score -= 0.1;
    let status: PostureSummary["status"] =
      score > 0.7 ? "Good" : score > 0.5 ? "Fair" : "Poor";
    return { status, headAngle, shoulderAlignment: shoulderAlign, advice: getAdvice(headAngle, shoulderAlign) };
  }

  // Initialize camera and monitoring
  async function startMonitoring() {
    setLoading(true);
    setSummary(null);
    // Get video stream
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      setStreamSupported(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      // Load posenet model
      const poseNetModel = await posenet.load();

      setMonitoring(true);
      analyzePosture(poseNetModel);
    } catch (e) {
      setStreamSupported(false);
      setLoading(false);
    }
  }

  // Analyze posture every 5s
  function analyzePosture(model: posenet.PoseNet) {
    async function monitor() {
      if (!videoRef.current || videoRef.current.readyState < 2) {
        setTimeout(monitor, 1000);
        return;
      }
      const pose = await model.estimateSinglePose(videoRef.current, {
        flipHorizontal: true,
      });
      if (pose.score > 0.35) {
        const nose = getKeypoint(pose.keypoints, "nose");
        const leftShoulder = getKeypoint(pose.keypoints, "leftShoulder");
        const rightShoulder = getKeypoint(pose.keypoints, "rightShoulder");
        const headAngle = calcHeadForward(nose, leftShoulder, rightShoulder);
        const shoulderAlign = calcShoulderAlignment(leftShoulder, rightShoulder);
        setSummary(summarize(headAngle, shoulderAlign));
      } else {
        setSummary({
          status: "Poor",
          headAngle: null,
          shoulderAlignment: null,
          advice: ["No reliable pose found; ensure you are well lit and facing the camera."],
        });
      }
      if (monitoring) setTimeout(monitor, 5000);
    }
    monitor();
    setLoading(false);
  }

  // Cleanup
  function stopMonitoring() {
    setMonitoring(false);
    setLoading(false);
    setSummary(null);
    if (videoRef.current?.srcObject) {
      // @ts-ignore
      videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
  }

  useEffect(() => {
    return () => {
      stopMonitoring();
    };
    // eslint-disable-next-line
  }, []);

  return (
    <Card className="w-full max-w-xl mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ArrowUp className="h-5 w-5 text-purple-600" />
          Posture Monitoring (Webcam)
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Uses your device camera to analyze sitting posture using AI.
        </p>
      </CardHeader>
      <CardContent>
        <Alert>
          <AlertDescription>
            This tool uses your webcam and PoseNet AI to estimate your posture in real time. No video is sent over the network. <Badge variant="secondary">Privacy-safe</Badge>
          </AlertDescription>
        </Alert>
        <div className="flex flex-col items-center mt-4 space-y-4">
          <video
            ref={videoRef}
            style={{ width: 260, height: 180, borderRadius: 12, border: "2px solid #E5E7EB" }}
            autoPlay
            playsInline
            muted
          />
          {!monitoring ? (
            <Button onClick={startMonitoring} disabled={loading}>
              Start Posture Monitor
            </Button>
          ) : (
            <Button variant="destructive" onClick={stopMonitoring}>
              Stop Monitor
            </Button>
          )}
          {!streamSupported && (
            <div className="text-red-500 text-sm">
              Camera not accessible. Check browser permissions.
            </div>
          )}
          {summary && (
            <div className="w-full max-w-xs flex flex-col items-center gap-2">
              <Badge
                className={
                  summary.status === "Good"
                    ? "bg-green-500 text-white"
                    : summary.status === "Fair"
                    ? "bg-yellow-400 text-black"
                    : "bg-red-500 text-white"
                }
              >
                Posture: {summary.status}
              </Badge>
              <div className="grid grid-cols-2 gap-1 text-xs w-full">
                <div>
                  <b>Head angle</b>:{" "}
                  {summary.headAngle === null ? "-" : summary.headAngle.toFixed(1) + "°"}
                </div>
                <div>
                  <b>Shoulder align</b>:{" "}
                  {summary.shoulderAlignment === null
                    ? "-"
                    : summary.shoulderAlignment.toFixed(1) + " px"}
                </div>
              </div>
              {summary.advice.map((a, i) => (
                <div className="text-xs text-muted-foreground text-center" key={i}>
                  {a}
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
