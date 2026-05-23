/**
 * testimonialsData.ts
 * ---------------------------------------------------------------------------
 * Client testimonials. Avatars are emoji or short initials by default — swap
 * `avatar` to an image path under `src/assets/images/...` to use a real photo.
 * ---------------------------------------------------------------------------
 */

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string; // can be initials, emoji, or a path to an image
  rating: number; // 1..5
}

const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Arvind delivered a stunning, premium website ahead of schedule. The animations and attention to detail completely elevated our brand.',
    name: 'Sara Mitchell',
    role: 'Founder',
    company: 'Northwind Studio',
    avatar: 'SM',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Outstanding frontend craftsmanship. The 3D hero and motion design felt like an Apple-level launch page. Highly recommended.',
    name: 'Daniel Park',
    role: 'Product Lead',
    company: 'Lumen AI',
    avatar: 'DP',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'Reliable, communicative and incredibly talented. The site is fast, beautiful, and converts better than our previous version.',
    name: 'Maya Rodríguez',
    role: 'Marketing Director',
    company: 'Casa Verde',
    avatar: 'MR',
    rating: 5,
  },
  {
    id: 't4',
    quote:
      'Pixel-perfect, on-brand, and a pleasure to work with. Arvind treats every detail like it matters — because it does.',
    name: 'Yusuf Ahmed',
    role: 'CTO',
    company: 'Orbit Labs',
    avatar: 'YA',
    rating: 5,
  },
];

export default testimonialsData;
