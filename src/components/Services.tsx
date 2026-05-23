/**
 * Services.tsx
 * ---------------------------------------------------------------------------
 * Services grid. Icon string keys in servicesData.ts are mapped here to
 * react-icons components — keeping the data file framework-agnostic.
 * ---------------------------------------------------------------------------
 */

import { motion } from 'framer-motion';
import {
  HiOutlineCode,
  HiOutlineColorSwatch,
  HiOutlineCube,
  HiOutlineDeviceMobile,
  HiOutlineLightningBolt,
  HiOutlineSearch,
  HiCheck,
} from 'react-icons/hi';
import type { IconType } from 'react-icons';
import servicesData, { type ServiceIconKey } from '@/data/servicesData';
import SectionHeader from './SectionHeader';

const ICONS: Record<ServiceIconKey, IconType> = {
  code: HiOutlineCode,
  palette: HiOutlineColorSwatch,
  cube3d: HiOutlineCube,
  mobile: HiOutlineDeviceMobile,
  speed: HiOutlineLightningBolt,
  seo: HiOutlineSearch,
};

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Services"
          title="What I can build for you"
          subtitle="From premium frontends to 3D-rich landing pages, ready for production deployment."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, i) => {
            const Icon = ICONS[service.icon] ?? HiOutlineCode;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                whileHover={{ y: -6 }}
                className="glass glass-hover group relative overflow-hidden p-7"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -inset-px -z-10 rounded-2xl bg-brand-gradient opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30" />

                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand/20">
                  <Icon size={24} aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{service.description}</p>

                <ul className="mt-5 space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink-muted">
                      <HiCheck className="mt-0.5 flex-none text-brand-accent" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
