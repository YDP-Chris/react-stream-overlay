import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocalStorageObject } from '../hooks/useLocalStorage';
import { defaultSettings, demoMessages, demoAlerts } from '../utils/defaultSettings';

const OverlayContext = createContext();

export function useOverlay() {
  const context = useContext(OverlayContext);
  if (!context) {
    throw new Error('useOverlay must be used within an OverlayProvider');
  }
  return context;
}

export function OverlayProvider({ children }) {
  const [settings, setSettings, updateSetting] = useLocalStorageObject('overlay-settings', defaultSettings);
  const [chatMessages, setChatMessages] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isConfigMode, setIsConfigMode] = useState(false);

  // Demo mode intervals
  useEffect(() => {
    if (!settings.demo?.enabled) return;

    const chatInterval = setInterval(() => {
      const randomMessage = demoMessages[Math.floor(Math.random() * demoMessages.length)];
      addChatMessage({
        ...randomMessage,
        id: Date.now() + Math.random(),
        timestamp: Date.now()
      });
    }, settings.demo.chatInterval || 3000);

    const alertInterval = setInterval(() => {
      const randomAlert = demoAlerts[Math.floor(Math.random() * demoAlerts.length)];
      showAlert({
        ...randomAlert,
        id: Date.now() + Math.random(),
        timestamp: Date.now()
      });
    }, settings.demo.alertInterval || 8000);

    return () => {
      clearInterval(chatInterval);
      clearInterval(alertInterval);
    };
  }, [settings.demo?.enabled, settings.demo?.chatInterval, settings.demo?.alertInterval]);

  // Check URL parameters for mode
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    const config = params.get('config');

    if (mode === 'overlay') {
      setIsConfigMode(false);
      document.body.classList.add('overlay-mode');
    } else if (config === 'true') {
      setIsConfigMode(true);
      document.body.classList.remove('overlay-mode');
    } else {
      // Default to config mode for easier development
      setIsConfigMode(true);
      document.body.classList.remove('overlay-mode');
    }
  }, []);

  const addChatMessage = (message) => {
    setChatMessages(prev => {
      const newMessages = [...prev, message];
      // Keep only the last maxMessages
      const maxMessages = settings.chat?.maxMessages || 10;
      return newMessages.slice(-maxMessages);
    });
  };

  const showAlert = (alert) => {
    const alertWithId = {
      ...alert,
      id: alert.id || Date.now() + Math.random(),
      timestamp: alert.timestamp || Date.now()
    };

    setAlerts(prev => [...prev, alertWithId]);

    // Auto-remove alert after duration
    const duration = settings.alerts?.duration || 5000;
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== alertWithId.id));
    }, duration);
  };

  const toggleDemo = () => {
    updateSetting('demo.enabled', !settings.demo?.enabled);
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    setChatMessages([]);
    setAlerts([]);
  };

  const updatePosition = (component, position) => {
    updateSetting(`${component}.position`, position);
  };

  const toggleVisibility = (component) => {
    updateSetting(`${component}.visible`, !settings[component]?.visible);
  };

  const toggleConfigMode = () => {
    setIsConfigMode(prev => !prev);
    if (isConfigMode) {
      document.body.classList.add('overlay-mode');
    } else {
      document.body.classList.remove('overlay-mode');
    }
  };

  // Add some initial demo messages for immediate visual feedback
  useEffect(() => {
    if (chatMessages.length === 0 && !settings.demo?.enabled) {
      // Add a few welcome messages
      setTimeout(() => addChatMessage({
        id: 'welcome-1',
        username: 'ReactOverlay',
        message: 'Welcome to React Stream Overlay! 🎉',
        timestamp: Date.now()
      }), 500);

      setTimeout(() => addChatMessage({
        id: 'welcome-2',
        username: 'System',
        message: 'Drag components around to position them!',
        timestamp: Date.now()
      }), 1500);

      setTimeout(() => addChatMessage({
        id: 'welcome-3',
        username: 'Helper',
        message: 'Toggle demo mode to see live examples',
        timestamp: Date.now()
      }), 2500);
    }
  }, []);

  const contextValue = {
    settings,
    setSettings,
    updateSetting,
    chatMessages,
    alerts,
    isConfigMode,
    addChatMessage,
    showAlert,
    toggleDemo,
    resetSettings,
    updatePosition,
    toggleVisibility,
    toggleConfigMode
  };

  return (
    <OverlayContext.Provider value={contextValue}>
      {children}
    </OverlayContext.Provider>
  );
}