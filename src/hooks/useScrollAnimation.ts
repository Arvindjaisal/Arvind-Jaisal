/**
 * useScrollAnimation.ts
 * ---------------------------------------------------------------------------
 * Tiny IntersectionObserver hook: returns a ref + `inView` boolean.
 * Used to trigger fade/slide animations on scroll without pulling in a
 * heavier scroll library.
 *
 * Honors `prefers-reduced-motion` — if set, returns `inView=true` immediately
 * so users see the final state without animating.
 * ---------------------------------------------------------------------------
 */

import { useEffect, useRef, useState } from 'react';

export interface UseScrollAnimationOptions {
  /** Fraction of element visible before triggering. 0..1 */
  threshold?: number;
  /** rootMargin per IntersectionObserver spec */
  rootMargin?: string;
  /** Trigger only once and then disconnect (default: true) */
  once?: boolean;
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollAnimationOptions = {}
) {
  const { threshold = 0.15, rootMargin = '0px 0px -10% 0px', once = true } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Respect reduced motion: jump straight to the final state.
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setInView(true);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView } as const;
}

export default useScrollAnimation;
