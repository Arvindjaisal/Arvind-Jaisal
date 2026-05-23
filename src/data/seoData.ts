/**
 * seoData.ts
 * ---------------------------------------------------------------------------
 * Single source of truth for all SEO meta tags injected at runtime.
 * Includes: title, description, keywords, canonical URL, Open Graph and
 * Twitter Card data. The applySeo() util in src/utils/seo.ts reads this
 * and updates <head> on app boot.
 * ---------------------------------------------------------------------------
 */

export interface SeoData {
  title: string;
  description: string;
  keywords: string[];
  author: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: 'website' | 'profile';
  twitterCard: 'summary' | 'summary_large_image';
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  twitterHandle: string;
  themeColor: string;
  locale: string;
}

const seoData: SeoData = {
  title:
    'Arvind Jaisal — Frontend Developer & Creative Web Designer | Premium 3D Portfolio',
  description:
    'Premium, modern, interactive websites with smooth UI, 3D animation, and high-performance frontend design. Frontend Developer & Creative Web Designer for international clients.',
  keywords: [
    'Arvind Jaisal',
    'Frontend Developer',
    'Creative Web Designer',
    'React Developer',
    'Three.js',
    'GSAP',
    'Framer Motion',
    'Premium Portfolio',
    '3D Animated Website',
    'UI/UX',
    'Freelance Frontend Developer',
    'International Remote',
  ],
  author: 'Arvind Jaisal',
  canonicalUrl: 'https://your-domain.com',
  ogTitle: 'Arvind Jaisal — Frontend Developer & Creative Web Designer',
  ogDescription:
    'Premium, modern, interactive websites with smooth UI, 3D animation, and high-performance frontend design.',
  ogImage: 'https://your-domain.com/favicon.svg',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Arvind Jaisal — Frontend Developer & Creative Web Designer',
  twitterDescription:
    'Premium 3D animated portfolio. Smooth UI, motion design, and high-performance frontend.',
  twitterImage: 'https://your-domain.com/favicon.svg',
  twitterHandle: '@arvindjaisal',
  themeColor: '#0b0b12',
  locale: 'en_US',
};

export default seoData;
