import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glowColor?: string;
}

export function GlassCard({
  children,
  className = '',
  hoverEffect = true,
  glowColor = 'rgba(225, 6, 0, 0.15)',
}: GlassCardProps) {
  return (
    <motion.div
      className={`relative backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden ${className}`}
      whileHover={
        hoverEffect
          ? {
              y: -4,
              borderColor: 'rgba(225, 6, 0, 0.3)',
              boxShadow: `0 20px 40px rgba(0, 0, 0, 0.3), 0 0 30px ${glowColor}`,
            }
          : {}
      }
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
