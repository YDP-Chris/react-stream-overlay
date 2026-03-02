import { useState, useCallback } from 'react';

export function useDragPosition(initialPosition, onPositionChange) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState(initialPosition);

  const handleDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleDragStop = useCallback((e, data) => {
    setIsDragging(false);
    const newPosition = { x: data.x, y: data.y };
    setPosition(newPosition);

    if (onPositionChange) {
      onPositionChange(newPosition);
    }
  }, [onPositionChange]);

  const handleDrag = useCallback((e, data) => {
    const newPosition = { x: data.x, y: data.y };
    setPosition(newPosition);
  }, []);

  const setPositionManually = useCallback((newPosition) => {
    setPosition(newPosition);
    if (onPositionChange) {
      onPositionChange(newPosition);
    }
  }, [onPositionChange]);

  return {
    position,
    isDragging,
    dragHandlers: {
      onStart: handleDragStart,
      onDrag: handleDrag,
      onStop: handleDragStop
    },
    setPosition: setPositionManually
  };
}