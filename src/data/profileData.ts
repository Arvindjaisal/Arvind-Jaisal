/**
 * profileData.ts
 * ---------------------------------------------------------------------------
 * The single source of truth for the *person* whose portfolio this is.
 * Edit this file (and only this file) to rebrand the portfolio for a new
 * client — name, role, tagline, hero copy, about copy, profile image, etc.
 * ---------------------------------------------------------------------------
 */

export interface ProfileData {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  location: string;
  availability: 'available' | 'limited' | 'unavailable';
  availabilityLabel: string;

  hero: {
    greeting: string;
    headline: string[]; // rendered as multi-line headline
    subheadline: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    image: string;
    imageAlt: string;
    backgroundImage: string;
  };

  about: {
    title: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    highlights: string[];
    resumeUrl?: string;
  };

  focusAreas: string[];
}

const profileData: ProfileData = {
  name: 'Arvind Jaisal',
  shortName: 'Arvind',
  role: 'Frontend Developer & Creative Web Designer',
  tagline:
    'I build premium, modern, interactive websites with smooth UI, 3D animation, and high-performance frontend design.',
  location: 'India · Remote · Worldwide',
  availability: 'available',
  availabilityLabel: 'Available for freelance & remote work',

  hero: {
    greeting: "Hello, I'm",
    headline: ['Frontend Developer', '& Creative Web Designer'],
    subheadline:
      'Premium, modern, interactive websites with smooth UI, 3D animation, and high-performance frontend design — built for international clients.',
    ctaPrimary: { label: 'View Projects', href: '#projects' },
    ctaSecondary: { label: 'Contact Me', href: '#contact' },
    image: '/src/assets/images/profile/profile-main.svg',
    imageAlt: 'Portrait illustration of Arvind Jaisal',
    backgroundImage: '/src/assets/images/backgrounds/hero-bg.svg',
  },

  about: {
    title: 'About Me',
    paragraphs: [
      'I am a frontend developer and creative web designer focused on crafting premium, high-performance digital experiences. I specialize in building modern, animated, responsive websites for startups, agencies and international remote clients.',
      'My work blends clean engineering with strong visual design — interactive UI, 3D motion, glassmorphism, and pixel-perfect responsiveness — so every site feels fast, premium, and on-brand.',
      'I take projects from concept to deployment: design, build, optimize for SEO and performance, and ship to production on Vercel with custom domains and analytics.',
    ],
    image: '/src/assets/images/profile/profile-secondary.svg',
    imageAlt: 'Workspace photo representing Arvind Jaisal',
    highlights: [
      'Modern, premium frontend interfaces',
      'Interactive UI/UX & 3D motion design',
      'Performance-optimized & SEO-ready',
      'Freelance & international remote projects',
    ],
    resumeUrl: '#',
  },

  focusAreas: [
    'Modern Frontend Development',
    'Interactive UI/UX',
    'Responsive Design',
    'Premium Visual Experience',
    'Creative Web Interfaces',
    'Performance Optimized Layouts',
    'Freelance & International Remote Projects',
  ],
};

export default profileData;
