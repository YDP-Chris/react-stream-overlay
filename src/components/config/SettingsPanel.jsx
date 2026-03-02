import React, { useState } from 'react';
import { useOverlay } from '../../context/OverlayContext';
import {
  Settings,
  MessageCircle,
  Bell,
  Camera,
  Palette,
  Eye,
  EyeOff,
  Play,
  Pause,
  RotateCcw,
  Copy,
  ExternalLink,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import Button from '../common/Button';
import ColorPicker from './ColorPicker';
import PositionControls from './PositionControls';
import { defaultSettings } from '../../utils/defaultSettings';

export default function SettingsPanel() {
  const {
    settings,
    updateSetting,
    toggleVisibility,
    toggleDemo,
    resetSettings,
    addChatMessage,
    showAlert
  } = useOverlay();

  const [expandedSections, setExpandedSections] = useState({
    chat: true,
    alerts: false,
    webcam: false,
    theme: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const copyOverlayUrl = () => {
    const url = `${window.location.origin}${window.location.pathname}?mode=overlay`;
    navigator.clipboard.writeText(url);
  };

  const testChatMessage = () => {
    addChatMessage({
      id: Date.now(),
      username: 'TestUser',
      message: 'This is a test message! 🎮',
      timestamp: Date.now()
    });
  };

  const testAlert = () => {
    showAlert({
      id: Date.now(),
      type: 'follow',
      username: 'NewFollower',
      message: 'Thanks for the awesome stream!',
      timestamp: Date.now()
    });
  };

  const SettingSection = ({ title, icon: Icon, isExpanded, onToggle, children }) => (
    <div className="bg-gray-800 rounded-lg border border-gray-700">
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between hover:bg-gray-750 transition-colors rounded-t-lg"
      >
        <div className="flex items-center gap-3">
          <Icon size={20} className="text-stream-purple" />
          <span className="font-medium text-white">{title}</span>
        </div>
        {isExpanded ? (
          <ChevronDown size={20} className="text-gray-400" />
        ) : (
          <ChevronRight size={20} className="text-gray-400" />
        )}
      </button>

      {isExpanded && (
        <div className="p-4 pt-0 space-y-4 border-t border-gray-700">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <div className="w-96 h-full bg-gray-900 border-l border-gray-700 overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <Settings size={24} className="text-stream-purple" />
          <h2 className="text-xl font-bold text-white">Overlay Settings</h2>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={toggleDemo}
            variant={settings.demo?.enabled ? 'success' : 'secondary'}
            size="sm"
            className="flex items-center gap-2"
          >
            {settings.demo?.enabled ? <Pause size={14} /> : <Play size={14} />}
            Demo Mode
          </Button>
          <Button
            onClick={resetSettings}
            variant="danger"
            size="sm"
            className="flex items-center gap-2"
          >
            <RotateCcw size={14} />
            Reset All
          </Button>
        </div>
      </div>

      {/* OBS Integration */}
      <div className="p-4 border-b border-gray-700 bg-gray-800">
        <h3 className="font-medium text-white mb-2">OBS Browser Source URL</h3>
        <div className="flex gap-2">
          <code className="flex-1 p-2 bg-gray-900 text-green-400 text-xs rounded border font-mono">
            {window.location.origin}?mode=overlay
          </code>
          <Button onClick={copyOverlayUrl} size="sm" variant="ghost">
            <Copy size={14} />
          </Button>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Copy this URL and add it as a Browser Source in OBS Studio
        </p>
      </div>

      {/* Settings Sections */}
      <div className="p-4 space-y-4">
        {/* Chat Settings */}
        <SettingSection
          title="Chat Overlay"
          icon={MessageCircle}
          isExpanded={expandedSections.chat}
          onToggle={() => toggleSection('chat')}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-300">Visible</span>
            <Button
              onClick={() => toggleVisibility('chat')}
              variant={settings.chat?.visible ? 'success' : 'secondary'}
              size="sm"
            >
              {settings.chat?.visible ? <Eye size={14} /> : <EyeOff size={14} />}
            </Button>
          </div>

          <PositionControls
            position={settings.chat?.position || { x: 50, y: 50 }}
            onPositionChange={(pos) => updateSetting('chat.position', pos)}
            label="Position"
            defaults={defaultSettings.chat.position}
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Width
              </label>
              <input
                type="number"
                value={settings.chat?.width || 350}
                onChange={(e) => updateSetting('chat.width', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-stream-purple"
                min="200"
                max="600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Height
              </label>
              <input
                type="number"
                value={settings.chat?.height || 400}
                onChange={(e) => updateSetting('chat.height', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-stream-purple"
                min="200"
                max="800"
              />
            </div>
          </div>

          <ColorPicker
            label="Username Color"
            value={settings.chat?.usernameColor}
            onChange={(color) => updateSetting('chat.usernameColor', color)}
          />

          <div className="flex gap-2">
            <Button onClick={testChatMessage} variant="secondary" size="sm">
              Test Message
            </Button>
          </div>
        </SettingSection>

        {/* Alert Settings */}
        <SettingSection
          title="Alert Notifications"
          icon={Bell}
          isExpanded={expandedSections.alerts}
          onToggle={() => toggleSection('alerts')}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-300">Visible</span>
            <Button
              onClick={() => toggleVisibility('alerts')}
              variant={settings.alerts?.visible ? 'success' : 'secondary'}
              size="sm"
            >
              {settings.alerts?.visible ? <Eye size={14} /> : <EyeOff size={14} />}
            </Button>
          </div>

          <PositionControls
            position={settings.alerts?.position || { x: 300, y: 50 }}
            onPositionChange={(pos) => updateSetting('alerts.position', pos)}
            label="Position"
            defaults={defaultSettings.alerts.position}
          />

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Duration (ms)
            </label>
            <input
              type="number"
              value={settings.alerts?.duration || 5000}
              onChange={(e) => updateSetting('alerts.duration', parseInt(e.target.value))}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-stream-purple"
              min="1000"
              max="15000"
            />
          </div>

          <Button onClick={testAlert} variant="secondary" size="sm">
            Test Alert
          </Button>
        </SettingSection>

        {/* Webcam Frame Settings */}
        <SettingSection
          title="Webcam Frame"
          icon={Camera}
          isExpanded={expandedSections.webcam}
          onToggle={() => toggleSection('webcam')}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-300">Visible</span>
            <Button
              onClick={() => toggleVisibility('webcamFrame')}
              variant={settings.webcamFrame?.visible ? 'success' : 'secondary'}
              size="sm"
            >
              {settings.webcamFrame?.visible ? <Eye size={14} /> : <EyeOff size={14} />}
            </Button>
          </div>

          <PositionControls
            position={settings.webcamFrame?.position || { x: 500, y: 300 }}
            onPositionChange={(pos) => updateSetting('webcamFrame.position', pos)}
            label="Position"
            defaults={defaultSettings.webcamFrame.position}
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Width
              </label>
              <input
                type="number"
                value={settings.webcamFrame?.width || 320}
                onChange={(e) => updateSetting('webcamFrame.width', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-stream-purple"
                min="200"
                max="800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Height
              </label>
              <input
                type="number"
                value={settings.webcamFrame?.height || 240}
                onChange={(e) => updateSetting('webcamFrame.height', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-stream-purple"
                min="150"
                max="600"
              />
            </div>
          </div>

          <ColorPicker
            label="Border Color"
            value={settings.webcamFrame?.borderColor}
            onChange={(color) => updateSetting('webcamFrame.borderColor', color)}
          />
        </SettingSection>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 text-center">
        <p className="text-xs text-gray-400">
          React Stream Overlay v1.0.0
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Free alternative to Streamlabs
        </p>
      </div>
    </div>
  );
}