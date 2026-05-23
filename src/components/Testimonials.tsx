/**
 * Testimonials.tsx
 * ---------------------------------------------------------------------------
 * Client testimonials grid. Avatar field accepts an image path (rendered as
 * <img>) or a short text (rendered as initials in a brand-gradient circle).
 * ---------------------------------------------------------------------------
 */

import { motion } from 'framer-motion';
import { HiStar, HiOutlineChatAlt2 } from 'react-icons/hi';
import testimonialsData from '@/data/testimonialsData';
import { assetUrl } from '@/utils/assetUrl';
import SectionHeader from './SectionHeader';

function looksLikeImage(s: string) {
  return /^(https?:|data:|\/|\.)/.test(s) || /\.(svg|png|jpe?g|webp|gif|avif)$/i.test(s);
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Testimonials"
          title="What clients say"
          subtitle="Founders, product leads, and marketing teams I've shipped premium work with."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonialsData.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass glass-hover relative overflow-hidden p-7"
            >
              <HiOutlineChatAlt2
                aria-hidden="true"
                className="absolute right-6 top-6 text-brand/30"
                size={48}
              />

              <div className="flex items-center gap-1 text-brand-accent">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <HiStar key={idx} aria-hidden="true" />
                ))}
                <span className="sr-only">{t.rating} out of 5 stars</span>
              </div>

              <blockquote className="mt-4 text-base text-ink sm:text-lg">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3">
                {looksLikeImage(t.avatar) ? (
                  <img
                    src={assetUrl(t.avatar)}
                    alt=""
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-brand/30"
                    loading="lazy"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 place-items-center rounded-full bg-brand-gradient text-sm font-bold text-white"
                  >
                    {t.avatar}
                  </span>
                )}
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-muted">
                    {t.role} · {t.company}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
