/**
 * Hero.tsx
 * ---------------------------------------------------------------------------
 * Hero section with:
 *  - Lightweight 3D animated background (lazy-loaded R3F canvas)
 *  - Animated headline (line-by-line reveal)
 *  - Two CTAs from profileData
 *  - Profile portrait card with subtle tilt + parallax
 *
 * The 3D canvas falls back gracefully if WebGL is unavailable (the canvas
 * simply won't render and a CSS gradient backdrop is shown instead).
 * ---------------------------------------------------------------------------
 */

import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight, HiOutlineSparkles } from 'react-icons/hi';
import profileData from '@/data/profileData';
import { assetUrl } from '@/utils/assetUrl';

const HeroBackground = lazy(() => import('./HeroBackground'));

const headlineVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const lineVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.3, 1] } },
};

export default function Hero() {
  const { hero, name, role, location, availabilityLabel } = profileData;

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-40"
    >
      {/* 3D background — non-blocking */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Suspense fallback={null}>
          <HeroBackground />
        </Suspense>
        {/* CSS gradient fallback (always visible behind canvas) */}
        <div className="absolute inset-0 bg-radial-glow" />
        <div className="absolute inset-0 bg-grid opacity-40" />
      </div>

      <div className="container-x grid grid-cols-1 items-center gap-12 px-5 pb-20 sm:px-8 md:pb-28 lg:grid-cols-12 lg:px-12">
        {/* Left: copy */}
        <div className="lg:col-span-7">
          {/* Availability pill */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip chip-brand"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            {availabilityLabel}
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 font-mono text-sm uppercase tracking-[0.3em] text-ink-muted"
          >
            {hero.greeting} <span className="text-ink">{name}</span>
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={headlineVariants}
            initial="hidden"
            animate="visible"
            className="mt-3 h-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {hero.headline.map((line, i) => (
              <motion.span key={i} variants={lineVariants} className="block">
                {i === hero.headline.length - 1 ? (
                  <span className="text-gradient-anim">{line}</span>
                ) : (
                  <span className="text-ink">{line}</span>
                )}
              </motion.span>
            ))}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 max-w-2xl text-base text-ink-muted sm:text-lg"
          >
            {hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href={hero.ctaPrimary.href} className="btn-primary">
              {hero.ctaPrimary.label}
              <HiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={hero.ctaSecondary.href} className="btn-ghost">
              <HiOutlineSparkles />
              {hero.ctaSecondary.label}
            </a>
          </motion.div>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.2em] text-ink-dim"
          >
            <span>{role}</span>
            <span className="hidden h-1 w-1 rounded-full bg-ink-dim sm:inline-block" />
            <span>{location}</span>
          </motion.div>
        </div>

        {/* Right: portrait card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.2, 0.7, 0.3, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="glass relative mx-auto max-w-md overflow-hidden rounded-3xl p-2 sm:p-3">
            <div className="absolute -inset-px -z-10 rounded-3xl bg-brand-gradient opacity-40 blur-2xl" />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
              <img
                src={assetUrl(hero.image)}
                alt={hero.imageAlt}
                width={520}
                height={650}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
              {/* Soft overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/0 to-bg/0" />
            </div>

            {/* Floating mini-card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-white/10 bg-bg-card/90 px-4 py-3 backdrop-blur-xl sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim">
                Now building
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">Premium 3D portfolios</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 hidden rounded-2xl border border-white/10 bg-bg-card/90 px-4 py-3 backdrop-blur-xl sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim">
                Stack
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">React · TS · Three.js</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
