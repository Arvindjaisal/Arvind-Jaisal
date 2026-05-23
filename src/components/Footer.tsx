/**
 * Footer.tsx
 * ---------------------------------------------------------------------------
 * Footer with brand mark, social icon row (from socialLinks), and copyright.
 * Empty/missing social hrefs are filtered out so the footer stays clean.
 * ---------------------------------------------------------------------------
 */

import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { HiOutlineMail, HiOutlineGlobe } from 'react-icons/hi';
import type { IconType } from 'react-icons';
import socialLinks, { type SocialLink } from '@/data/socialLinks';
import profileData from '@/data/profileData';

const ICONS: Record<SocialLink['icon'], IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
  twitter: FaXTwitter,
  email: HiOutlineMail,
  globe: HiOutlineGlobe,
};

const NAV: Array<{ label: string; href: string }> = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const links = socialLinks.filter((l) => l.href && l.href !== '#');

  return (
    <footer className="relative mt-10 border-t border-white/5 bg-bg-soft/50">
      <div className="container-x px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient font-display text-lg font-bold text-white shadow-glow">
                {profileData.shortName.charAt(0)}
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-ink">
                {profileData.name}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm text-ink-muted">
              {profileData.role}. Premium, modern, interactive websites for clients
              worldwide.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-ink-dim">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline text-ink-muted hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-ink-dim">
              Connect
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {links.map((s) => {
                const Icon = ICONS[s.icon] ?? HiOutlineGlobe;
                return (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-ink-muted transition-all hover:border-brand/40 hover:bg-brand/10 hover:text-brand"
                    >
                      <Icon size={16} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-dim">
            © {year} {profileData.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink-dim">
            Built with <span className="text-brand">React</span>,{' '}
            <span className="text-brand">Three.js</span> &{' '}
            <span className="text-brand">Tailwind CSS</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
