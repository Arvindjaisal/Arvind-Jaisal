/**
 * About.tsx
 * ---------------------------------------------------------------------------
 * About section: text content + image + highlight chips, all sourced from
 * profileData.about. Uses Framer Motion for scroll-in fade.
 * ---------------------------------------------------------------------------
 */

import { motion } from 'framer-motion';
import { HiCheck } from 'react-icons/hi';
import profileData from '@/data/profileData';
import { assetUrl } from '@/utils/assetUrl';
import SectionHeader from './SectionHeader';

export default function About() {
  const { about, focusAreas } = profileData;

  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="About"
          title={about.title}
          subtitle="A focused frontend developer building premium experiences end-to-end."
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="glass relative overflow-hidden rounded-3xl p-2">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl">
                <img
                  src={assetUrl(about.image)}
                  alt={about.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-brand-gradient opacity-30 blur-2xl" />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="space-y-5 text-base text-ink-muted sm:text-lg">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Highlights list */}
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {about.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
                >
                  <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-md bg-brand/20 text-brand">
                    <HiCheck size={14} />
                  </span>
                  <span className="text-sm text-ink">{h}</span>
                </li>
              ))}
            </ul>

            {/* Focus area chips */}
            <div className="mt-8 flex flex-wrap gap-2">
              {focusAreas.map((f) => (
                <span key={f} className="chip">
                  {f}
                </span>
              ))}
            </div>

            {about.resumeUrl && (
              <a
                href={about.resumeUrl}
                className="btn-ghost mt-8"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Resume
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
