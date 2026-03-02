import React from 'react';
import { useOverlay } from '../../context/OverlayContext';
import DraggableWrapper from '../common/DraggableWrapper';
import ChatOverlay from './ChatOverlay';
import AlertOverlay from './AlertOverlay';
import WebcamFrame from './WebcamFrame';

export default function OverlayCanvas() {
  const { settings, updatePosition, isConfigMode } = useOverlay();

  // In overlay mode, use full viewport. In config mode, use constrained area
  const canvasStyle = isConfigMode
    ? {
        width: '100%',
        height: '600px',
        position: 'relative',
        backgroundColor: '#1a1a1a',
        backgroundImage: `
          radial-gradient(circle at 25% 25%, rgba(100, 65, 165, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, rgba(0, 255, 136, 0.1) 0%, transparent 50%)
        `
      }
    : {
        width: '100vw',
        height: '100vh',
        position: 'relative',
        backgroundColor: 'transparent'
      };

  return (
    <div className="relative overflow-hidden" style={canvasStyle}>
      {/* Grid overlay for configuration mode */}
      {isConfigMode && (
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}
        />
      )}

      {/* Chat Overlay */}
      {settings.chat?.visible && (
        <DraggableWrapper
          position={settings.chat.position}
          onPositionChange={(pos) => updatePosition('chat', pos)}
          disabled={!isConfigMode}
          bounds="parent"
          handle=".drag-handle"
        >
          <div className="group">
            {isConfigMode && (
              <div className="drag-handle absolute -top-8 left-0 right-0 h-6 bg-stream-purple bg-opacity-50 rounded-t-md flex items-center justify-center text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-grab">
                Drag Chat
              </div>
            )}
            <ChatOverlay />
          </div>
        </DraggableWrapper>
      )}

      {/* Alert Overlay */}
      {settings.alerts?.visible && (
        <DraggableWrapper
          position={settings.alerts.position}
          onPositionChange={(pos) => updatePosition('alerts', pos)}
          disabled={!isConfigMode}
          bounds="parent"
          handle=".drag-handle"
        >
          <div className="group">
            {isConfigMode && (
              <div className="drag-handle absolute -top-8 left-0 right-0 h-6 bg-stream-green bg-opacity-50 rounded-t-md flex items-center justify-center text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-grab">
                Drag Alerts
              </div>
            )}
            <AlertOverlay />
          </div>
        </DraggableWrapper>
      )}

      {/* Webcam Frame */}
      {settings.webcamFrame?.visible && (
        <DraggableWrapper
          position={settings.webcamFrame.position}
          onPositionChange={(pos) => updatePosition('webcamFrame', pos)}
          disabled={!isConfigMode}
          bounds="parent"
          handle=".drag-handle"
        >
          <div className="group">
            {isConfigMode && (
              <div className="drag-handle absolute -top-8 left-0 right-0 h-6 bg-stream-gold bg-opacity-50 rounded-t-md flex items-center justify-center text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-grab">
                Drag Webcam Frame
              </div>
            )}
            <WebcamFrame />
          </div>
        </DraggableWrapper>
      )}

      {/* Instructions for overlay mode */}
      {!isConfigMode && !settings.chat?.visible && !settings.alerts?.visible && !settings.webcamFrame?.visible && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white p-8 bg-black bg-opacity-50 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">React Stream Overlay</h2>
            <p className="text-gray-300 mb-4">
              No overlay components are currently visible.
            </p>
            <p className="text-sm text-gray-400">
              Add <code>?config=true</code> to the URL to access settings.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}