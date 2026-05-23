/**
 * Stats.tsx
 * ---------------------------------------------------------------------------
 * Experience / stats counter section. Counters animate from 0 → final value
 * once the section enters the viewport. Uses requestAnimationFrame (no GSAP
 * dependency required for this simple lerp).
 * ---------------------------------------------------------------------------
 */

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import statsData, { type Stat } from '@/data/statsData';
import useScrollAnimation from '@/hooks/useScrollAnimation';

function Counter({ stat, start }: { stat: Stat; start: boolean }) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start || startedRef.current) return;
    startedRef.current = true;

    const duration = 1500;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * stat.value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, stat.value]);

  return (
    <span className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
      <span className="text-gradient">{value}</span>
      {stat.suffix && <span className="text-brand">{stat.suffix}</span>}
    </span>
  );
}

export default function Stats() {
  const { ref, inView } = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section id="experience" className="section">
      <div className="container-x">
        <div
          ref={ref}
          className="glass relative overflow-hidden rounded-3xl px-6 py-12 sm:px-10 sm:py-14"
        >
          <div className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-brand-gradient opacity-20 blur-2xl" />
          <div className="grid grid-cols-2 gap-8 sm:gap-10 md:grid-cols-4">
            {statsData.map((stat, i) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <Counter stat={stat} start={inView} />
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-ink-muted sm:text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
