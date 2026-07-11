'use client';

import { ReactLenis } from 'lenis/react';
import { useReducedMotionSafe } from '@/lib/utils';
import { ReactNode } from 'react';

export function SmoothScroll({ children }: { children: ReactNode }) {
  const isReducedMotion = useReducedMotionSafe();

  if (isReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
