/**
 * Projects.tsx
 * ---------------------------------------------------------------------------
 * Project gallery with category filter pills + 3D tilt cards.
 * - Filter is client-side only, derived from project.category prefix
 * - 3D tilt is a small mouse-tracked transform (no library) for performance
 * - Cards link to liveDemoUrl + githubUrl with safe rel attributes
 * ---------------------------------------------------------------------------
 */

import { useMemo, useState, useRef, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowUpRight } from 'react-icons/hi2';
import { HiOutlineCode } from 'react-icons/hi';
import projectData, { type Project } from '@/data/projectData';
import { assetUrl } from '@/utils/assetUrl';
import SectionHeader from './SectionHeader';
import useReducedMotion from '@/hooks/useReducedMotion';

function categoryRoot(c: string): string {
  // "Hospitality · Web Design" → "Hospitality"
  return c.split('·')[0].trim();
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = py * -8;
    const ry = px * 10;
    el.style.setProperty('--rx', `${rx}deg`);
    el.style.setProperty('--ry', `${ry}deg`);
    el.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
    el.style.setProperty('--my', `${(py + 0.5) * 100}%`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', `0deg`);
    el.style.setProperty('--ry', `0deg`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.35) }}
      className="group"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass glass-hover relative h-full overflow-hidden p-2 [perspective:1200px]"
        style={{
          transform: 'rotateX(var(--rx,0)) rotateY(var(--ry,0))',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.25s ease-out',
        }}
      >
        {/* Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
          <img
            src={assetUrl(project.image)}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent" />

          {/* Cursor-tracked highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgb(var(--brand) / 0.25), transparent 60%)',
            }}
          />

          {/* Category */}
          <span className="absolute left-4 top-4 chip chip-brand">
            {project.category}
          </span>
          {project.featured && (
            <span className="absolute right-4 top-4 chip">★ Featured · {project.year}</span>
          )}
        </div>

        {/* Body */}
        <div className="p-5">
          <h3 className="font-display text-xl font-semibold text-ink">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-ink-muted">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-ink-muted"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2">
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-4 !py-2 text-xs"
              aria-label={`Open live demo for ${project.title}`}
            >
              Live Demo <HiArrowUpRight />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !px-4 !py-2 text-xs"
              aria-label={`Open GitHub repo for ${project.title}`}
            >
              <HiOutlineCode /> Code
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    projectData.forEach((p) => set.add(categoryRoot(p.category)));
    return Array.from(set);
  }, []);
  const [active, setActive] = useState('All');

  const visible = useMemo(() => {
    if (active === 'All') return projectData;
    return projectData.filter((p) => categoryRoot(p.category) === active);
  }, [active]);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work"
          subtitle="A curated mix of premium client builds, landing pages, dashboards, and creative interfaces."
        />

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((c) => {
            const isActive = active === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={`rounded-full px-4 py-2 text-sm transition-all ${
                  isActive
                    ? 'bg-brand-gradient text-white shadow-glow'
                    : 'border border-white/10 bg-white/[0.03] text-ink-muted hover:text-ink'
                }`}
                aria-pressed={isActive}
              >
                {c}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
