import React, { useEffect, useRef } from 'react';
import { useOverlay } from '../../context/OverlayContext';
import { MessageCircle } from 'lucide-react';

export default function ChatOverlay() {
  const { settings, chatMessages } = useOverlay();
  const messagesEndRef = useRef(null);
  const { chat } = settings;

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  if (!chat?.visible) return null;

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const containerStyle = {
    width: chat.width || 350,
    height: chat.height || 400,
    backgroundColor: chat.backgroundColor || 'rgba(0, 0, 0, 0.7)',
    borderRadius: `${chat.borderRadius || 8}px`,
    fontSize: `${chat.fontSize || 14}px`,
    fontFamily: chat.fontFamily || 'Inter'
  };

  return (
    <div
      className="glass-effect custom-scrollbar"
      style={containerStyle}
    >
      {/* Header */}
      <div className="flex items-center gap-2 p-3 border-b border-gray-600">
        <MessageCircle size={16} color={chat.usernameColor || '#6441a5'} />
        <span
          className="font-medium text-shadow"
          style={{ color: chat.textColor || '#ffffff' }}
        >
          Stream Chat
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 h-full">
        {chatMessages.length === 0 ? (
          <div
            className="text-center text-gray-400 py-8"
            style={{ fontSize: `${(chat.fontSize || 14) * 0.9}px` }}
          >
            <MessageCircle size={32} className="mx-auto mb-2 opacity-50" />
            <p>No messages yet...</p>
            <p className="text-xs mt-1">Enable demo mode to see live examples</p>
          </div>
        ) : (
          chatMessages.map((message, index) => (
            <div
              key={message.id || index}
              className={`message-enter ${chat.animateMessages ? 'animate-fade-in' : ''}`}
            >
              <div className="flex items-start gap-2">
                {chat.showTimestamps && (
                  <span
                    className="text-gray-400 text-xs mt-0.5 shrink-0"
                    style={{ fontSize: `${(chat.fontSize || 14) * 0.8}px` }}
                  >
                    {formatTimestamp(message.timestamp)}
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span
                      className="font-medium text-shadow shrink-0"
                      style={{
                        color: chat.usernameColor || '#6441a5',
                        fontSize: `${chat.fontSize || 14}px`
                      }}
                    >
                      {message.username}:
                    </span>
                    <span
                      className="text-shadow break-words"
                      style={{
                        color: chat.textColor || '#ffffff',
                        fontSize: `${chat.fontSize || 14}px`,
                        wordBreak: 'break-word',
                        lineHeight: '1.4'
                      }}
                    >
                      {message.message}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}