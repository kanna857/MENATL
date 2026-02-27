
export const startCameraStream = async (): Promise<MediaStream> => {
  const mediaStream = await navigator.mediaDevices.getUserMedia({
    video: { 
      facingMode: "environment", 
      width: { ideal: 640 }, 
      height: { ideal: 480 } 
    }
  });

  // Try to enable flashlight
  const track = mediaStream.getVideoTracks()[0];
  const capabilities = track.getCapabilities?.();
  if (capabilities && "torch" in capabilities) {
    try {
      await track.applyConstraints({
        advanced: [{ torch: true } as any]
      });
    } catch (e) {
      console.log("Torch not supported");
    }
  }

  return mediaStream;
};

export const stopCameraStream = (stream: MediaStream | null) => {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
};
