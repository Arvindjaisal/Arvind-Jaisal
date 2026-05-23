/**
 * SectionHeader.tsx
 * ---------------------------------------------------------------------------
 * Reusable section heading: small eyebrow label, large gradient title and
 * optional subtitle. Supports a `center` variant.
 * ---------------------------------------------------------------------------
 */

import { motion } from 'framer-motion';

type HeadingLevel = 'h1' | 'h2' | 'h3';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  as?: HeadingLevel;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
  as: Heading = 'h2',
}: SectionHeaderProps) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.5 }}
          className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-brand"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.6, delay: 0.05 }}
      >
        <Heading className="h-display text-3xl sm:text-4xl md:text-5xl">
          <span className="text-gradient">{title}</span>
        </Heading>
      </motion.div>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base text-ink-muted sm:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
