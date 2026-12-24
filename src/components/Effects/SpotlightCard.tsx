import { type MouseEvent, type ReactNode, useRef, useState } from 'react';
import { AccentTone } from '../../types/portfolio';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: AccentTone;
  animatedBorder?: boolean;
}

const SPOTLIGHT_RGBA: Record<AccentTone, string> = {
  teal: 'rgba(15, 118, 110, 0.14)',
  indigo: 'rgba(79, 70, 229, 0.14)',
  coral: 'rgba(225, 29, 72, 0.12)',
  amber: 'rgba(217, 119, 6, 0.13)',
};

export function SpotlightCard({
  children,
  className = '',
  accent = 'teal',
  animatedBorder = false,
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden ${animatedBorder ? 'animated-gradient-border' : ''} ${className}`}
    >
      {/* Subtle desktop cursor-follow spotlight overlay (no custom cursor) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden transition-opacity duration-300 md:block"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, ${SPOTLIGHT_RGBA[accent]}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
