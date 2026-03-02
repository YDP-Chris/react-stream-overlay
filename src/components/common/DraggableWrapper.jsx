import React from 'react';
import Draggable from 'react-draggable';
import { useDragPosition } from '../../hooks/useDragPosition';

export default function DraggableWrapper({
  children,
  position,
  onPositionChange,
  disabled = false,
  bounds = 'parent',
  className = '',
  handle = null
}) {
  const {
    position: currentPosition,
    isDragging,
    dragHandlers,
    setPosition
  } = useDragPosition(position, onPositionChange);

  // Update position if prop changes (for manual position updates)
  React.useEffect(() => {
    if (position.x !== currentPosition.x || position.y !== currentPosition.y) {
      setPosition(position);
    }
  }, [position.x, position.y]);

  return (
    <Draggable
      position={currentPosition}
      onStart={dragHandlers.onStart}
      onDrag={dragHandlers.onDrag}
      onStop={dragHandlers.onStop}
      disabled={disabled}
      bounds={bounds}
      handle={handle}
    >
      <div
        className={`absolute ${isDragging ? 'dragging' : ''} ${className}`}
        style={{
          position: 'absolute',
          zIndex: isDragging ? 1000 : 10
        }}
      >
        {children}
      </div>
    </Draggable>
  );
}