import React from 'react';
import { Move, RotateCcw } from 'lucide-react';

export default function PositionControls({ position, onPositionChange, label, defaults }) {
  const handleInputChange = (axis, value) => {
    const numValue = parseInt(value) || 0;
    onPositionChange({
      ...position,
      [axis]: numValue
    });
  };

  const resetPosition = () => {
    if (defaults) {
      onPositionChange(defaults);
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-300 flex items-center gap-2">
          <Move size={14} />
          {label}
        </label>
      )}

      <div className="flex gap-2">
        {/* X Position */}
        <div className="flex-1">
          <label className="block text-xs text-gray-400 mb-1">X Position</label>
          <input
            type="number"
            value={position.x || 0}
            onChange={(e) => handleInputChange('x', e.target.value)}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white text-sm focus:outline-none focus:border-stream-purple"
            min="0"
            max="1920"
          />
        </div>

        {/* Y Position */}
        <div className="flex-1">
          <label className="block text-xs text-gray-400 mb-1">Y Position</label>
          <input
            type="number"
            value={position.y || 0}
            onChange={(e) => handleInputChange('y', e.target.value)}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white text-sm focus:outline-none focus:border-stream-purple"
            min="0"
            max="1080"
          />
        </div>

        {/* Reset Button */}
        {defaults && (
          <div className="flex items-end">
            <button
              onClick={resetPosition}
              className="p-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-gray-300 hover:text-white transition-colors"
              title="Reset to default position"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Visual indicator */}
      <div className="text-xs text-gray-400">
        Position: ({position.x || 0}, {position.y || 0})
      </div>
    </div>
  );
}