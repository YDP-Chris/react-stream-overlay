export const defaultSettings = {
  // Display settings
  mode: 'overlay', // 'overlay' or 'config'

  // Chat settings
  chat: {
    visible: true,
    position: { x: 50, y: 50 },
    maxMessages: 10,
    fontSize: 14,
    fontFamily: 'Inter',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    textColor: '#ffffff',
    usernameColor: '#6441a5',
    width: 350,
    height: 400,
    borderRadius: 8,
    showTimestamps: true,
    animateMessages: true
  },

  // Alert settings
  alerts: {
    visible: true,
    position: { x: 300, y: 50 },
    duration: 5000,
    fontSize: 16,
    fontFamily: 'Inter',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    textColor: '#ffffff',
    width: 400,
    height: 100,
    borderRadius: 8,
    showSound: false,
    colors: {
      follow: '#00ff88',
      subscribe: '#ffb000',
      donation: '#ff4444',
      host: '#6441a5',
      raid: '#ff6b6b'
    }
  },

  // Webcam frame settings
  webcamFrame: {
    visible: false,
    position: { x: 500, y: 300 },
    width: 320,
    height: 240,
    borderWidth: 4,
    borderColor: '#6441a5',
    borderStyle: 'solid',
    borderRadius: 12,
    shadow: true,
    shadowColor: 'rgba(0, 0, 0, 0.5)'
  },

  // Global theme
  theme: {
    primaryColor: '#6441a5',
    secondaryColor: '#ffffff',
    backgroundColor: '#1a1a1a',
    accentColor: '#00ff88'
  },

  // Demo mode
  demo: {
    enabled: false,
    chatInterval: 3000,
    alertInterval: 8000
  }
};

export const alertTypes = [
  { type: 'follow', label: 'New Follower', color: '#00ff88', icon: '👤' },
  { type: 'subscribe', label: 'New Subscriber', color: '#ffb000', icon: '⭐' },
  { type: 'donation', label: 'Donation', color: '#ff4444', icon: '💝' },
  { type: 'host', label: 'Host', color: '#6441a5', icon: '🏠' },
  { type: 'raid', label: 'Raid', color: '#ff6b6b', icon: '⚔️' }
];

export const demoMessages = [
  { username: 'StreamFan42', message: 'Hey everyone! 👋', timestamp: Date.now() },
  { username: 'GamerPro', message: 'This overlay looks sick!', timestamp: Date.now() },
  { username: 'ChatModerator', message: 'Welcome to the stream!', timestamp: Date.now() },
  { username: 'ViewerOne', message: 'Can you show us the settings?', timestamp: Date.now() },
  { username: 'TechEnthusiast', message: 'Is this free to use?', timestamp: Date.now() },
  { username: 'StreamSupporter', message: 'Amazing work on this overlay! 🔥', timestamp: Date.now() }
];

export const demoAlerts = [
  { type: 'follow', username: 'NewViewer123', message: 'Thanks for the great content!' },
  { type: 'subscribe', username: 'SuperFan', message: 'Keep up the awesome streams!', months: 3 },
  { type: 'donation', username: 'GenerousViewer', message: 'Love what you do!', amount: '$5.00' },
  { type: 'host', username: 'FriendlyStreamer', message: 'Hosting with 50 viewers!' },
  { type: 'raid', username: 'BigStreamer', message: 'Raiding with 200 viewers!' }
];