/**
 * projectData.ts
 * ---------------------------------------------------------------------------
 * All projects shown on the portfolio. Add, edit or remove entries here.
 * No component code needs to change.
 *
 * Image paths are resolved at runtime by the project component — falling back
 * to a generic placeholder if the file is missing.
 * ---------------------------------------------------------------------------
 */

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  category: string;
  techStack: string[];
  image: string;
  imageAlt: string;
  liveDemoUrl: string;
  githubUrl: string;
  featured: boolean;
  year: number;
}

const projectData: Project[] = [
  {
    id: 'p1',
    title: 'Luxury Hotel Website',
    slug: 'luxury-hotel-website',
    description:
      'A cinematic luxury hotel website with parallax scroll, 3D hero scene, and elegant booking UX.',
    longDescription:
      'Designed and built a fully responsive luxury hotel website featuring scroll-driven storytelling, a WebGL hero scene, custom typography, and a refined room-booking flow. Optimized for Lighthouse performance and Core Web Vitals.',
    category: 'Hospitality · Web Design',
    techStack: ['React', 'TypeScript', 'GSAP', 'Three.js', 'Tailwind CSS'],
    image: '/src/assets/images/projects/project-1.svg',
    imageAlt: 'Luxury hotel website mockup',
    liveDemoUrl: '#',
    githubUrl: '#',
    featured: true,
    year: 2025,
  },
  {
    id: 'p2',
    title: 'AI Business Landing Page',
    slug: 'ai-business-landing',
    description:
      'A futuristic landing page for an AI SaaS startup, with animated data viz and conversion-tuned UX.',
    longDescription:
      'Crafted a high-conversion landing page for an AI business product. Includes animated hero, scroll-triggered feature reveals, pricing comparison table, and integrated lead-capture form with frontend validation.',
    category: 'AI · SaaS · Marketing',
    techStack: ['React', 'Framer Motion', 'Tailwind CSS', 'TypeScript'],
    image: '/src/assets/images/projects/project-2.svg',
    imageAlt: 'AI business landing page mockup',
    liveDemoUrl: '#',
    githubUrl: '#',
    featured: true,
    year: 2025,
  },
  {
    id: 'p3',
    title: 'Premium Portfolio Website',
    slug: 'premium-portfolio',
    description:
      'A 3D animated personal portfolio with cursor glow, glassmorphism, and reusable template architecture.',
    longDescription:
      'Built a premium personal portfolio template with 3D background, custom cursor effects, glass cards, and a fully data-driven content layer. Designed for re-use across multiple client portfolios.',
    category: 'Portfolio · Template',
    techStack: ['React', 'Three.js', 'R3F', 'GSAP', 'Tailwind CSS'],
    image: '/src/assets/images/projects/project-3.svg',
    imageAlt: 'Premium portfolio website mockup',
    liveDemoUrl: '#',
    githubUrl: '#',
    featured: true,
    year: 2025,
  },
  {
    id: 'p4',
    title: 'SaaS Dashboard UI',
    slug: 'saas-dashboard-ui',
    description:
      'A modern, dark-themed SaaS analytics dashboard with charts, filters, and responsive layouts.',
    longDescription:
      'Designed and developed a SaaS analytics dashboard featuring a sidebar layout, theme toggle, real-time charts, table virtualization, and accessible form controls. Tuned for clarity and density.',
    category: 'SaaS · Dashboard · UI',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Charts'],
    image: '/src/assets/images/projects/project-4.svg',
    imageAlt: 'SaaS dashboard UI mockup',
    liveDemoUrl: '#',
    githubUrl: '#',
    featured: false,
    year: 2024,
  },
  {
    id: 'p5',
    title: 'Restaurant Website',
    slug: 'restaurant-website',
    description:
      'A warm, food-first restaurant website with menu showcase, reservations, and rich photography.',
    longDescription:
      'Designed a brand-led restaurant website with hero video, animated menu sections, reservation form, gallery, and Google Maps integration. Mobile-first and fully accessible.',
    category: 'Restaurant · Brand',
    techStack: ['React', 'Framer Motion', 'Tailwind CSS'],
    image: '/src/assets/images/projects/project-5.svg',
    imageAlt: 'Restaurant website mockup',
    liveDemoUrl: '#',
    githubUrl: '#',
    featured: false,
    year: 2024,
  },
  {
    id: 'p6',
    title: 'E-commerce Landing Page',
    slug: 'ecommerce-landing',
    description:
      'A conversion-optimized e-commerce landing page with sticky CTA, social proof, and rich product visuals.',
    longDescription:
      'Built a conversion-focused e-commerce landing page including hero product reveal, lifestyle sections, testimonial carousel, sticky checkout CTA, and FAQ. Fully responsive and SEO-ready.',
    category: 'E-commerce · Marketing',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    image: '/src/assets/images/projects/project-6.svg',
    imageAlt: 'E-commerce landing page mockup',
    liveDemoUrl: '#',
    githubUrl: '#',
    featured: true,
    year: 2024,
  },
];

export default projectData;
