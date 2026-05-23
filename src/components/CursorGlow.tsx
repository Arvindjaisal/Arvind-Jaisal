/**
 * CursorGlow.tsx
 * ---------------------------------------------------------------------------
 * Soft brand-tinted glow that follows the mouse cursor. Pure DOM + CSS
 * transforms (no React re-renders) for performance.
 *
 * Disabled on touch devices and when prefers-reduced-motion is on.
 * ---------------------------------------------------------------------------
 */

import { useEffect, useRef } from 'react';
import useReducedMotion from '@/hooks/useReducedMotion';

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    // Skip on coarse-pointer (touch) devices
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      // Smooth lerp
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      el.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[400px] w-[400px] rounded-full opacity-60 mix-blend-screen md:block"
      style={{
        background:
          'radial-gradient(closest-side, rgb(var(--brand) / 0.22), rgb(var(--brand-accent) / 0.08) 50%, transparent 70%)',
        filter: 'blur(8px)',
        willChange: 'transform',
      }}
    />
  );
}
