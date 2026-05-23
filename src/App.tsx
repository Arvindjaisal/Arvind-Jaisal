/**
 * App.tsx
 * ---------------------------------------------------------------------------
 * Top-level app shell. Responsibilities:
 *  - Apply runtime SEO + theme on mount (from data files)
 *  - Show a premium loading screen on first paint
 *  - Lay out the page sections in order
 *
 * No client data lives in this file — all content is sourced from src/data/*.
 * ---------------------------------------------------------------------------
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { applySeo, applyTheme } from '@/utils/seo';

import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CursorGlow from '@/components/CursorGlow';

// Heavy WebGL scene is code-split so first paint stays fast.
const ThreeScene = lazy(() => import('@/components/ThreeScene'));

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applyTheme(); // dark by default (see themeData.defaultMode)
    applySeo();

    // Fast loader exit — let critical fonts/images settle, then fade out.
    const t = window.setTimeout(() => setLoading(false), 1200);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <Loader visible={loading} />
      <CursorGlow />

      <a
        href="#main"
        className="sr-only focus:not-sr-only fixed top-3 left-3 z-[100] rounded-md bg-bg-card px-4 py-2 text-sm text-ink shadow-glow"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="relative">
        <Hero />

        {/* 3D interactive showcase — lazy-loaded */}
        <section
          id="showcase"
          aria-label="3D interactive showcase"
          className="section relative overflow-hidden"
        >
          <div className="container-x">
            <Suspense
              fallback={
                <div className="glass aspect-[16/9] w-full animate-pulse rounded-3xl" />
              }
            >
              <ThreeScene />
            </Suspense>
          </div>
        </section>

        <About />
        <Skills />
        <Services />
        <Projects />
        <Stats />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
