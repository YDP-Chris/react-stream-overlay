import React from 'react';
import { useOverlay } from '../../context/OverlayContext';
import { Bell, Heart, Star, Gift, Home, Sword } from 'lucide-react';

const alertIcons = {
  follow: Heart,
  subscribe: Star,
  donation: Gift,
  host: Home,
  raid: Sword
};

const defaultColors = {
  follow: '#00ff88',
  subscribe: '#ffb000',
  donation: '#ff4444',
  host: '#6441a5',
  raid: '#ff6b6b'
};

export default function AlertOverlay() {
  const { settings, alerts } = useOverlay();
  const { alerts: alertSettings } = settings;

  if (!alertSettings?.visible) return null;

  const containerStyle = {
    width: alertSettings.width || 400,
    minHeight: alertSettings.height || 100,
    fontSize: `${alertSettings.fontSize || 16}px`,
    fontFamily: alertSettings.fontFamily || 'Inter'
  };

  return (
    <div style={containerStyle} className="space-y-2">
      {alerts.map((alert, index) => {
        const IconComponent = alertIcons[alert.type] || Bell;
        const alertColor = alertSettings.colors?.[alert.type] || defaultColors[alert.type] || '#6441a5';

        const alertStyle = {
          backgroundColor: alertSettings.backgroundColor || 'rgba(0, 0, 0, 0.8)',
          borderRadius: `${alertSettings.borderRadius || 8}px`,
          borderLeft: `4px solid ${alertColor}`
        };

        return (
          <div
            key={alert.id}
            className="alert-enter glass-effect p-4 flex items-center gap-3"
            style={alertStyle}
          >
            {/* Icon */}
            <div
              className="shrink-0 p-2 rounded-full"
              style={{ backgroundColor: `${alertColor}20` }}
            >
              <IconComponent
                size={24}
                color={alertColor}
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div
                className="font-bold text-shadow"
                style={{
                  color: alertSettings.textColor || '#ffffff',
                  fontSize: `${alertSettings.fontSize || 16}px`
                }}
              >
                {getAlertTitle(alert)}
              </div>

              {alert.message && (
                <div
                  className="text-shadow mt-1"
                  style={{
                    color: alertSettings.textColor || '#ffffff',
                    fontSize: `${(alertSettings.fontSize || 16) * 0.9}px`,
                    opacity: 0.9
                  }}
                >
                  "{alert.message}"
                </div>
              )}

              {(alert.amount || alert.months) && (
                <div
                  className="text-shadow mt-1 font-medium"
                  style={{
                    color: alertColor,
                    fontSize: `${(alertSettings.fontSize || 16) * 0.9}px`
                  }}
                >
                  {alert.amount && `Amount: ${alert.amount}`}
                  {alert.months && `${alert.months} month${alert.months > 1 ? 's' : ''}`}
                </div>
              )}
            </div>

            {/* Close indicator */}
            <div className="shrink-0 text-gray-400">
              <div
                className="w-1 h-8 rounded-full animate-pulse"
                style={{ backgroundColor: alertColor }}
              />
            </div>
          </div>
        );
      })}

      {/* Placeholder when no alerts */}
      {alerts.length === 0 && (
        <div
          className="glass-effect p-4 text-center text-gray-400"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            borderRadius: `${alertSettings.borderRadius || 8}px`,
            minHeight: alertSettings.height || 100,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <Bell size={24} className="mb-2 opacity-50" />
          <div style={{ fontSize: `${(alertSettings.fontSize || 16) * 0.9}px` }}>
            Alerts will appear here
          </div>
          <div style={{ fontSize: `${(alertSettings.fontSize || 16) * 0.7}px` }} className="mt-1">
            Enable demo mode to see examples
          </div>
        </div>
      )}
    </div>
  );
}

function getAlertTitle(alert) {
  switch (alert.type) {
    case 'follow':
      return `${alert.username} followed!`;
    case 'subscribe':
      return `${alert.username} subscribed!`;
    case 'donation':
      return `${alert.username} donated!`;
    case 'host':
      return `${alert.username} is hosting!`;
    case 'raid':
      return `${alert.username} is raiding!`;
    default:
      return `New ${alert.type}!`;
  }
}