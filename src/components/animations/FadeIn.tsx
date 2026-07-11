'use client';

import { motion } from 'framer-motion';
import { useReducedMotionSafe } from '@/lib/utils';
import { ReactNode } from 'react';

type FadeInProps = {
  children: ReactNode;
  duration?: number;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  className?: string;
};

export function FadeIn({
  children,
  duration = 0.6,
  delay = 0,
  direction = 'none',
  distance = 15,
  className = '',
}: FadeInProps) {
  const isReducedMotion = useReducedMotionSafe();

  if (isReducedMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.15, delay: delay * 0.3 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
