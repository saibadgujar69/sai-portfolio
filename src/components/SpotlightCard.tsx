import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'emerald' | 'cyan' | 'amber';
  onClick?: () => void;
}

const ACCENT_MAP = {
  emerald: {
    darkGlow: 'rgba(16, 185, 129, 0.16)',
    borderGlow: 'rgba(52, 211, 153, 0.45)',
  },
  cyan: {
    darkGlow: 'rgba(6, 182, 212, 0.16)',
    borderGlow: 'rgba(34, 211, 238, 0.45)',
  },
  amber: {
    darkGlow: 'rgba(245, 158, 11, 0.15)',
    borderGlow: 'rgba(251, 191, 36, 0.5)',
  },
};

export function SpotlightCard({
  children,
  className = '',
  accent = 'emerald',
  onClick,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const surfaceBackground = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${ACCENT_MAP[accent].darkGlow}, transparent 72%)`;
  const borderBackground = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, ${ACCENT_MAP[accent].borderGlow}, transparent 70%)`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      className={`group relative rounded-2xl border border-slate-200/90 bg-white/85 shadow-[0_8px_30px_-14px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-colors duration-300 dark:border-slate-800/90 dark:bg-[#0F141F]/80 dark:shadow-[0_12px_40px_-18px_rgba(0,0,0,0.75)] ${className}`}
    >
      {/* Border spotlight highlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px z-20 rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          background: borderBackground,
          opacity: hovered ? 1 : 0,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px',
        }}
      />
      {/* Surface radial spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          background: surfaceBackground,
          opacity: hovered ? 1 : 0,
        }}
      />
      {children}
    </div>
  );
}
