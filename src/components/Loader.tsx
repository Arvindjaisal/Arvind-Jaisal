/**
 * Loader.tsx
 * ---------------------------------------------------------------------------
 * Premium loading screen shown on first paint. Animates out cleanly via
 * Framer Motion. Renders the client's short name (from profileData) so it
 * stays auto-personalized.
 * ---------------------------------------------------------------------------
 */

import { AnimatePresence, motion } from 'framer-motion';
import profileData from '@/data/profileData';

interface LoaderProps {
  visible: boolean;
}

export default function Loader({ visible }: LoaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-bg"
          aria-busy="true"
          aria-live="polite"
          role="status"
        >
          {/* Subtle grid backdrop */}
          <div className="absolute inset-0 bg-grid opacity-30" />

          {/* Animated rings */}
          <div className="relative flex flex-col items-center">
            <div className="relative h-28 w-28">
              <motion.span
                className="absolute inset-0 rounded-full border border-brand/30"
                animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.span
                className="absolute inset-2 rounded-full border border-brand-accent/40"
                animate={{ scale: [1, 1.15, 1], opacity: [0.8, 0.2, 0.8] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut', delay: 0.2 }}
              />
              <motion.div
                className="absolute inset-5 flex items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              >
                <span className="font-display text-xl font-bold">
                  {profileData.shortName.charAt(0)}
                </span>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 font-display text-sm uppercase tracking-[0.4em] text-ink-muted"
            >
              Loading {profileData.shortName}
            </motion.p>

            <div className="mt-4 h-px w-40 overflow-hidden rounded-full bg-white/5">
              <div className="h-full w-1/2 shimmer" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
