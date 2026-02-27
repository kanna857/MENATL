import React from 'react';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { name: 'Day 1', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Day 2', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Day 3', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Day 4', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'Day 5', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Day 6', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Day 7', uv: 3490, pv: 4300, amt: 2100 },
];

const HealthDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Overview Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary">78</div>
              <p className="text-sm text-muted-foreground">Average Heart Rate</p>
            </CardContent>
          </Card>

          {/* Activity Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-green-500">12,456</div>
              <p className="text-sm text-muted-foreground">Steps Today</p>
            </CardContent>
          </Card>

          {/* Sleep Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Sleep</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-blue-500">7.5</div>
              <p className="text-sm text-muted-foreground">Hours Last Night</p>
            </CardContent>
          </Card>

          {/* Mood Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Mood</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-yellow-500">😊</div>
              <p className="text-sm text-muted-foreground">Overall Happy</p>
            </CardContent>
          </Card>

          {/* Nutrition Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Nutrition</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-orange-500">1,850</div>
              <p className="text-sm text-muted-foreground">Calories Consumed</p>
            </CardContent>
          </Card>

          {/* Hydration Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Hydration</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-cyan-500">6</div>
              <p className="text-sm text-muted-foreground">Glasses of Water</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Analytics */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Heart Rate Chart */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Heart Rate Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Mood Tracker Chart */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Mood Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="pv" stroke="#82ca9d" fill="#82ca9d" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* --- AI Core Section --- */}
      <div className="container mx-auto px-4 py-8 mt-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/80 rounded-lg shadow-lg p-8 border border-purple-200">
            <h2 className="text-3xl font-bold mb-4 text-gradient bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              AI Core
            </h2>
            <h3 className="text-xl font-semibold mb-3 text-purple-700">
              1. Heart Rate Detection (Camera + Flashlight)
            </h3>
            <p className="text-gray-700 mb-4">
              This Photoplethysmography (PPG) algorithm leverages your device camera and flashlight to measure heart rate by detecting changes in red channel intensity as blood pulses through a fingertip.<br />
              <span className="font-medium text-purple-800">Key Steps:</span> Camera access, flashlight activation, frame-by-frame red value sampling, signal filtering, and real-time BPM calculation.
            </p>
            <div className="mb-6 text-sm text-gray-800">
              <div className="mb-2 font-semibold flex items-center gap-2 text-rose-800">
                <span>Technical JavaScript Implementation</span>
              </div>
              <pre className="bg-gray-900 text-white rounded-lg p-3 text-xs overflow-x-auto mb-3"><code>{`
class HeartRateDetector {
  constructor() {
    this.videoElement = null;
    this.canvas = null;
    this.ctx = null;
    this.samples = [];
    this.sampleRate = 30; // fps
    this.analysisWindow = 10; // seconds
  }
  async startDetection() {
    // Access camera with constraints
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: 'environment', // back camera
        width: { ideal: 640 },
        height: { ideal: 480 }
      }
    });
    this.videoElement.srcObject = stream;
    // Enable flashlight (if supported)
    const track = stream.getVideoTracks()[0];
    await track.applyConstraints({
      advanced: [{ torch: true }]
    });
    this.processFrames();
  }
  processFrames() {
    const processFrame = () => {
      this.ctx.drawImage(this.videoElement, 0, 0);
      const imageData = this.ctx.getImageData(
        this.canvas.width/4, this.canvas.height/4,
        this.canvas.width/2, this.canvas.height/2
      );
      let redSum = 0;
      for (let i = 0; i < imageData.data.length; i += 4) {
        redSum += imageData.data[i];
      }
      const avgRed = redSum / (imageData.data.length / 4);
      this.samples.push({ timestamp: Date.now(), value: avgRed });
      const cutoff = Date.now() - (this.analysisWindow * 1000);
      this.samples = this.samples.filter(s => s.timestamp > cutoff);
      if (this.samples.length > this.sampleRate * 5) {
        this.calculateHeartRate();
      }
      requestAnimationFrame(processFrame);
    };
    processFrame();
  }
  calculateHeartRate() {
    const filtered = this.bandpassFilter(this.samples.map(s => s.value));
    const peaks = this.findPeaks(filtered);
    if (peaks.length > 2) {
      const intervals = [];
      for (let i = 1; i < peaks.length; i++) {
        intervals.push(peaks[i] - peaks[i-1]);
      }
      const avgInterval = intervals.reduce((a, b) => a + b) / intervals.length;
      const bpm = Math.round(60000 / (avgInterval * (1000/this.sampleRate)));
      if (bpm >= 40 && bpm <= 200) {
        this.onHeartRateDetected(bpm);
      }
    }
  }
  onHeartRateDetected(bpm) {
    // Publish health data, integrate with tasks, mood, etc.
  }
}
              `}</code></pre>
              <div className="mb-2 font-semibold flex items-center gap-2 text-sky-800">Mood Enhancement Example:</div>
              <pre className="bg-gray-900 text-white rounded-lg p-3 text-xs overflow-x-auto"><code>{`
function enhancedMoodDetection(facialMood, heartRate) {
  let adjustedMood = facialMood;
  if (heartRate > 100 && facialMood === 'calm') {
    adjustedMood = 'anxious';
  } else if (heartRate < 60 && facialMood === 'happy') {
    adjustedMood = 'relaxed';
  }
  return {
    mood: adjustedMood,
    confidence: calculateConfidence(facialMood, heartRate),
    physiological_state: categorizeHeartRate(heartRate)
  };
}
              `}</code></pre>
              <p className="text-gray-600 text-xs mt-2">
                This AI Core module is designed for educational purposes and illustrates the signal processing and logic used for non-invasive heart rate detection on a modern device.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* --- End AI Core Section --- */}
    </div>
  );
};

export default HealthDashboard;
