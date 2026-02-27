
import React from "react";

/**
 * Progress HUD shown while waiting for heart rate detection.
 * 
 * Props:
 * - showTroubleshoot: whether to show troubleshooting tips
 */
interface HeartRateProgressHUDProps {
  showTroubleshoot: boolean;
}

const HeartRateProgressHUD: React.FC<HeartRateProgressHUDProps> = ({ showTroubleshoot }) => (
  <div className="space-y-4">
    <div className="flex flex-col items-center gap-3">
      <span className="flex items-center justify-center">
        {/* Animated spinner */}
        <svg className="animate-spin h-8 w-8 text-purple-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-70" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      </span>
      <span className="text-primary font-medium">
        Analyzing... Please hold your finger steady over the camera.
      </span>
      <span className="text-xs text-muted-foreground">
        This may take up to <b>30 seconds</b> for best accuracy.
      </span>
    </div>
    {showTroubleshoot && (
      <div className="mt-2 text-xs bg-yellow-50 border border-yellow-200 rounded p-3 text-yellow-800 text-left shadow-sm">
        <b>Trouble?</b>
        <ul className="list-disc pl-4">
          <li>Make sure your finger <b>fully covers</b> the camera & flashlight.</li>
          <li>Don’t move or press too hard. Try a different finger or gently warming it up.</li>
          <li>Allow camera permissions if prompted.</li>
          <li>If the flashlight isn’t on, move to a bright area.</li>
          <li>Try restarting detection if no result appears after 40 sec.</li>
        </ul>
      </div>
    )}
  </div>
);

export default HeartRateProgressHUD;
