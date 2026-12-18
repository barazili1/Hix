import React, { useEffect, useRef, useState } from 'react';
import { Headset } from 'lucide-react';
import { audioManager } from '../utils/audioManager';

const SUPPORT_URL = 'https://t.me/PARIPULSE_MR3';
const BUTTON_SIZE = 56;
const EDGE_MARGIN = 16;

export const FloatingSupportButton: React.FC = () => {
  const [position, setPosition] = useState<{ x: number; y: number }>(() => {
    if (typeof window === 'undefined') return { x: EDGE_MARGIN, y: 500 };
    return {
      x: EDGE_MARGIN,
      y: Math.max(EDGE_MARGIN, window.innerHeight - BUTTON_SIZE - 20),
    };
  });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const didDragRef = useRef(false);

  const clampPosition = (x: number, y: number) => {
    const maxX = Math.max(EDGE_MARGIN, window.innerWidth - BUTTON_SIZE - EDGE_MARGIN);
    const maxY = Math.max(EDGE_MARGIN, window.innerHeight - BUTTON_SIZE - EDGE_MARGIN);
    return {
      x: Math.min(Math.max(EDGE_MARGIN, x), maxX),
      y: Math.min(Math.max(EDGE_MARGIN, y), maxY),
    };
  };

  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => clampPosition(prev.x, prev.y));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    didDragRef.current = false;
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      originX: position.x,
      originY: position.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.pointerX;
    const dy = e.clientY - dragStartRef.current.pointerY;

    if (!didDragRef.current && Math.hypot(dx, dy) > 6) {
      didDragRef.current = true;
    }

    if (didDragRef.current) {
      setPosition(
        clampPosition(
          dragStartRef.current.originX + dx,
          dragStartRef.current.originY + dy
        )
      );
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragStartRef.current = null;
    setIsDragging(false);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (didDragRef.current) {
      e.preventDefault();
      didDragRef.current = false;
      return;
    }
    audioManager.playClick();
  };

  return (
    <a
      href={SUPPORT_URL}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      aria-label="الدعم الفني"
      title="الدعم الفني"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClick={handleClick}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${BUTTON_SIZE}px`,
        height: `${BUTTON_SIZE}px`,
        touchAction: 'none',
      }}
      className={`fixed z-[300] flex items-center justify-center rounded-full border-2 border-[#3B82F6] bg-[#030712]/95 text-white backdrop-blur-xl select-none transition-shadow ${
        isDragging
          ? 'cursor-grabbing scale-105 shadow-[0_0_32px_rgba(59,130,246,0.85)]'
          : 'cursor-grab hover:scale-105 shadow-[0_0_24px_rgba(59,130,246,0.55)]'
      }`}
    >
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[rgba(59,130,246,0.16)] animate-ping opacity-40" />
      <span className="pointer-events-none absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#030712] bg-[#3B82F6] shadow-[0_0_10px_#3B82F6]" />
      <Headset className="relative h-6 w-6 text-[#3B82F6] drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
    </a>
  );
};

export default FloatingSupportButton;
