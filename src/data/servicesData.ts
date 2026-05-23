/**
 * servicesData.ts
 * ---------------------------------------------------------------------------
 * Services offered. The Services section reads from this file directly.
 * `icon` is a string key resolved to a react-icons component in the component
 * — this keeps this data file framework-agnostic and easy to edit.
 * ---------------------------------------------------------------------------
 */

export type ServiceIconKey =
  | 'code'
  | 'palette'
  | 'cube3d'
  | 'mobile'
  | 'speed'
  | 'seo';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  features: string[];
}

const servicesData: Service[] = [
  {
    id: 's1',
    title: 'Frontend Development',
    description:
      'Modern, scalable frontend builds with React, TypeScript, and clean architecture.',
    icon: 'code',
    features: ['React + TypeScript', 'Reusable components', 'Clean, maintainable code'],
  },
  {
    id: 's2',
    title: 'Creative Web Design',
    description:
      'Distinctive, on-brand UI design with premium typography, spacing, and visual identity.',
    icon: 'palette',
    features: ['Premium UI design', 'Custom design systems', 'Brand-led visuals'],
  },
  {
    id: 's3',
    title: '3D & Motion',
    description:
      'Smooth 3D scenes, scroll animations, and micro-interactions that feel high-end.',
    icon: 'cube3d',
    features: ['Three.js / R3F', 'GSAP & Framer Motion', 'Scroll-driven storytelling'],
  },
  {
    id: 's4',
    title: 'Responsive Design',
    description:
      'Pixel-perfect, mobile-first layouts that look great on every device.',
    icon: 'mobile',
    features: ['Mobile-first', 'Adaptive layouts', 'Touch-friendly UI'],
  },
  {
    id: 's5',
    title: 'Performance Optimization',
    description:
      'Fast loads, smooth interactions, optimized assets, and Core Web Vitals tuning.',
    icon: 'speed',
    features: ['Lighthouse-tuned', 'Lazy loading', 'Code splitting'],
  },
  {
    id: 's6',
    title: 'SEO & Deployment',
    description:
      'SEO-ready meta, sitemaps, structured semantics, and Vercel deployment with custom domains.',
    icon: 'seo',
    features: ['SEO-ready meta', 'Vercel deployment', 'Custom domain setup'],
  },
];

export default servicesData;
