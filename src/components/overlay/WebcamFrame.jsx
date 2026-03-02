import React from 'react';
import { useOverlay } from '../../context/OverlayContext';
import { Camera } from 'lucide-react';

export default function WebcamFrame() {
  const { settings } = useOverlay();
  const { webcamFrame } = settings;

  if (!webcamFrame?.visible) return null;

  const frameStyle = {
    width: webcamFrame.width || 320,
    height: webcamFrame.height || 240,
    borderWidth: `${webcamFrame.borderWidth || 4}px`,
    borderColor: webcamFrame.borderColor || '#6441a5',
    borderStyle: webcamFrame.borderStyle || 'solid',
    borderRadius: `${webcamFrame.borderRadius || 12}px`,
    boxShadow: webcamFrame.shadow
      ? `0 8px 32px ${webcamFrame.shadowColor || 'rgba(0, 0, 0, 0.5)'}`
      : 'none'
  };

  return (
    <div
      className="relative flex items-center justify-center bg-transparent"
      style={frameStyle}
    >
      {/* Frame border only - the actual webcam will be positioned behind this in OBS */}
      <div className="absolute inset-0 pointer-events-none" />

      {/* Optional preview content for configuration mode */}
      <div className="flex flex-col items-center justify-center text-gray-400 opacity-50">
        <Camera size={32} className="mb-2" />
        <div className="text-sm text-center">
          <div>Webcam Frame</div>
          <div className="text-xs mt-1">Position your webcam behind this in OBS</div>
        </div>
      </div>

      {/* Corner indicators */}
      <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 opacity-30" style={{ borderColor: webcamFrame.borderColor }} />
      <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 opacity-30" style={{ borderColor: webcamFrame.borderColor }} />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 opacity-30" style={{ borderColor: webcamFrame.borderColor }} />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 opacity-30" style={{ borderColor: webcamFrame.borderColor }} />
    </div>
  );
}