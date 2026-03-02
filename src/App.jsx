import React from 'react';
import { OverlayProvider, useOverlay } from './context/OverlayContext';
import OverlayCanvas from './components/overlay/OverlayCanvas';
import SettingsPanel from './components/config/SettingsPanel';
import { Settings, Monitor } from 'lucide-react';
import Button from './components/common/Button';

function AppContent() {
  const { isConfigMode, toggleConfigMode } = useOverlay();

  return (
    <div className="w-full h-screen flex">
      {/* Main Canvas Area */}
      <div className="flex-1 relative">
        <OverlayCanvas />

        {/* Mode Toggle Button (floating in overlay mode) */}
        {!isConfigMode && (
          <div className="absolute top-4 right-4">
            <Button
              onClick={toggleConfigMode}
              variant="ghost"
              className="bg-black bg-opacity-50 hover:bg-opacity-70 text-white border border-gray-600"
            >
              <Settings size={16} className="mr-2" />
              Configure
            </Button>
          </div>
        )}

        {/* Header in config mode */}
        {isConfigMode && (
          <div className="absolute top-0 left-0 right-0 bg-gray-900 bg-opacity-95 border-b border-gray-700 p-4 z-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                  <Monitor className="text-stream-purple" />
                  React Stream Overlay
                </h1>
                <p className="text-gray-400 mt-1">
                  Free alternative to Streamlabs • Drag components to reposition
                </p>
              </div>

              <Button
                onClick={toggleConfigMode}
                variant="secondary"
                className="flex items-center gap-2"
              >
                <Monitor size={16} />
                Overlay Mode
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Settings Panel */}
      {isConfigMode && <SettingsPanel />}
    </div>
  );
}

export default function App() {
  return (
    <OverlayProvider>
      <AppContent />
    </OverlayProvider>
  );
}