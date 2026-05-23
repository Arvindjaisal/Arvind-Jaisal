/**
 * seo.ts
 * ---------------------------------------------------------------------------
 * Runtime SEO + theme bootstrapping. Called once from App.tsx on mount.
 * - applySeo()   — writes meta tags from src/data/seoData.ts into <head>
 * - applyTheme() — writes CSS variables from src/data/themeData.ts onto :root
 *
 * Avoids any runtime HTML injection (no dangerouslySetInnerHTML).
 * ---------------------------------------------------------------------------
 */

import seoData from '@/data/seoData';
import themeData, { type ThemePalette } from '@/data/themeData';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string) {
  if (!href) return;
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeo(): void {
  document.title = seoData.title;
  document.documentElement.lang = (seoData.locale || 'en').split('_')[0];

  setMeta('name', 'description', seoData.description);
  setMeta('name', 'keywords', seoData.keywords.join(', '));
  setMeta('name', 'author', seoData.author);
  setMeta('name', 'theme-color', seoData.themeColor);
  setMeta('name', 'robots', 'index, follow');

  // Open Graph
  setMeta('property', 'og:type', seoData.ogType);
  setMeta('property', 'og:title', seoData.ogTitle);
  setMeta('property', 'og:description', seoData.ogDescription);
  setMeta('property', 'og:image', seoData.ogImage);
  setMeta('property', 'og:url', seoData.canonicalUrl);
  setMeta('property', 'og:locale', seoData.locale);

  // Twitter
  setMeta('name', 'twitter:card', seoData.twitterCard);
  setMeta('name', 'twitter:title', seoData.twitterTitle);
  setMeta('name', 'twitter:description', seoData.twitterDescription);
  setMeta('name', 'twitter:image', seoData.twitterImage);
  setMeta('name', 'twitter:site', seoData.twitterHandle);

  // Canonical
  setLink('canonical', seoData.canonicalUrl);
}

export function applyTheme(mode: 'dark' | 'light' = themeData.defaultMode): void {
  const palette: ThemePalette = mode === 'dark' ? themeData.dark : themeData.light;
  const root = document.documentElement;

  root.style.setProperty('--bg', palette.bg);
  root.style.setProperty('--bg-soft', palette.bgSoft);
  root.style.setProperty('--bg-card', palette.bgCard);
  root.style.setProperty('--ink', palette.ink);
  root.style.setProperty('--ink-muted', palette.inkMuted);
  root.style.setProperty('--ink-dim', palette.inkDim);
  root.style.setProperty('--brand', palette.brand);
  root.style.setProperty('--brand-accent', palette.brandAccent);
  root.style.setProperty('--brand-glow', palette.brandGlow);
  root.style.setProperty('--border', palette.border);

  root.classList.toggle('dark', mode === 'dark');
  root.dataset.theme = mode;
}
