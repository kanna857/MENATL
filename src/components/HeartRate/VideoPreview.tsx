import React from "react";
import { Camera, Play } from "lucide-react";

interface VideoPreviewProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  isDetecting: boolean;
  isMockMode: boolean;
}

export default function VideoPreview({ videoRef, isDetecting, isMockMode }: VideoPreviewProps) {
  if (isMockMode) {
    return (
      <div className="w-full h-32 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center border-2 border-dashed border-green-300">
        <div className="text-center">
          <Play className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <p className="text-sm text-green-700 font-medium">Mock Mode Active</p>
          <p className="text-xs text-green-600">Simulating heart rate detection</p>
        </div>
      </div>
    );
  }

  if (!isDetecting) {
    return (
      <div className="w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
        <div className="text-center">
          <Camera className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Camera not active</p>
          <p className="text-xs text-gray-500">Start detection to begin</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <video
        ref={videoRef}
        className="w-full h-32 object-cover rounded-lg border"
        autoPlay
        playsInline
        muted
      />
      <div className="absolute top-2 right-2">
        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
      </div>
      <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
        Place finger over lens
      </div>
    </div>
  );
}