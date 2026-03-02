import React, { useState } from 'react';
import { Palette } from 'lucide-react';

const presetColors = [
  '#6441a5', // Twitch Purple
  '#00ff88', // Stream Green
  '#ffb000', // Stream Gold
  '#ff4444', // Stream Red
  '#ff6b6b', // Light Red
  '#4ecdc4', // Teal
  '#45b7d1', // Blue
  '#96ceb4', // Light Green
  '#ffeaa7', // Light Yellow
  '#dda0dd', // Plum
  '#87ceeb', // Sky Blue
  '#f0a3ff', // Bright Pink
];

export default function ColorPicker({ value, onChange, label }) {
  const [isOpen, setIsOpen] = useState(false);
  const [customColor, setCustomColor] = useState(value || '#6441a5');

  const handleColorChange = (color) => {
    setCustomColor(color);
    onChange(color);
    setIsOpen(false);
  };

  const handleCustomColorChange = (e) => {
    const color = e.target.value;
    setCustomColor(color);
    onChange(color);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-300">
          {label}
        </label>
      )}

      <div className="relative">
        {/* Color Preview Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full h-10 rounded-lg border border-gray-600 flex items-center gap-3 px-3 hover:border-gray-500 transition-colors"
          style={{ backgroundColor: value || '#6441a5' }}
        >
          <div
            className="w-6 h-6 rounded border-2 border-white border-opacity-30"
            style={{ backgroundColor: value || '#6441a5' }}
          />
          <span className="text-white font-medium text-shadow">
            {value || '#6441a5'}
          </span>
          <Palette size={16} className="text-white ml-auto" />
        </button>

        {/* Color Picker Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 border border-gray-600 rounded-lg shadow-xl z-50 p-4">
            {/* Preset Colors */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Preset Colors
              </label>
              <div className="grid grid-cols-6 gap-2">
                {presetColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleColorChange(color)}
                    className="w-8 h-8 rounded border-2 border-gray-600 hover:border-gray-400 transition-colors"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Custom Color Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Custom Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={customColor}
                  onChange={handleCustomColorChange}
                  className="w-10 h-10 rounded border border-gray-600 cursor-pointer"
                />
                <input
                  type="text"
                  value={customColor}
                  onChange={(e) => {
                    setCustomColor(e.target.value);
                    if (e.target.value.match(/^#[0-9A-Fa-f]{6}$/)) {
                      onChange(e.target.value);
                    }
                  }}
                  placeholder="#6441a5"
                  className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:border-stream-purple"
                />
              </div>
            </div>

            {/* Close Button */}
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 text-white rounded transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}