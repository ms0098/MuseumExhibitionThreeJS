import { useRef, useCallback, useEffect, useState } from 'react';
import { Vec2 } from '@/game/types';

interface TouchControlsProps {
  onDirectionChange: (direction: Vec2) => void;
}

const JOYSTICK_SIZE = 120;
const KNOB_SIZE = 44;
const MAX_DIST = (JOYSTICK_SIZE - KNOB_SIZE) / 2;

const TouchControls = ({ onDirectionChange }: TouchControlsProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const [knobOffset, setKnobOffset] = useState<Vec2>({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const baseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleTouch = useCallback((clientX: number, clientY: number) => {
    const base = baseRef.current;
    if (!base) return;
    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > MAX_DIST) {
      dx = (dx / dist) * MAX_DIST;
      dy = (dy / dist) * MAX_DIST;
    }
    setKnobOffset({ x: dx, y: dy });
    const norm = Math.min(dist, MAX_DIST) / MAX_DIST;
    onDirectionChange({ x: (dx / MAX_DIST) * norm, y: (dy / MAX_DIST) * norm });
  }, [onDirectionChange]);

  const handleEnd = useCallback(() => {
    setActive(false);
    setKnobOffset({ x: 0, y: 0 });
    onDirectionChange({ x: 0, y: 0 });
  }, [onDirectionChange]);

  if (!isMobile) return null;

  return (
    <div
      className="fixed bottom-20 left-8 z-30 touch-none"
      style={{ width: JOYSTICK_SIZE, height: JOYSTICK_SIZE }}
    >
      <div
        ref={baseRef}
        className="w-full h-full rounded-full border-2 border-gold/30 bg-museum-panel/50 backdrop-blur-sm relative"
        onTouchStart={(e) => {
          setActive(true);
          const t = e.touches[0];
          handleTouch(t.clientX, t.clientY);
        }}
        onTouchMove={(e) => {
          if (!active) return;
          const t = e.touches[0];
          handleTouch(t.clientX, t.clientY);
        }}
        onTouchEnd={handleEnd}
        onTouchCancel={handleEnd}
      >
        <div
          className="absolute rounded-full bg-gold/60 shadow-lg transition-transform duration-75"
          style={{
            width: KNOB_SIZE,
            height: KNOB_SIZE,
            left: '50%',
            top: '50%',
            transform: `translate(calc(-50% + ${knobOffset.x}px), calc(-50% + ${knobOffset.y}px))`,
          }}
        />
      </div>
    </div>
  );
};

export default TouchControls;
