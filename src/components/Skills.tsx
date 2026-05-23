/**
 * Skills.tsx
 * ---------------------------------------------------------------------------
 * Skill groups → glass cards with animated progress bars. Bars only animate
 * when the card scrolls into view (whileInView).
 * ---------------------------------------------------------------------------
 */

import { motion } from 'framer-motion';
import skillsData from '@/data/skillsData';
import SectionHeader from './SectionHeader';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Skills"
          title="A modern frontend toolkit"
          subtitle="Years of focused experience across languages, frameworks, motion, and 3D."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillsData.map((group, gIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: gIdx * 0.08 }}
              className="glass glass-hover p-6"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-4">
                {group.skills.map((skill, sIdx) => (
                  <li key={skill.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-ink">{skill.name}</span>
                      <span className="font-mono text-xs text-ink-dim">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, margin: '-10%' }}
                        transition={{
                          duration: 1,
                          delay: 0.2 + sIdx * 0.08,
                          ease: 'easeOut',
                        }}
                        className="h-full rounded-full bg-brand-gradient"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
