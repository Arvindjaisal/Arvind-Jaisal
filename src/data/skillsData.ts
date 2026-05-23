/**
 * skillsData.ts
 * ---------------------------------------------------------------------------
 * Skills grouped by category. Each skill has a `level` from 0–100 used for
 * visual bars/rings. Only this file controls what shows in the Skills section.
 * ---------------------------------------------------------------------------
 */

export interface Skill {
  name: string;
  level: number; // 0..100
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: Skill[];
}

const skillsData: SkillGroup[] = [
  {
    id: 'g1',
    title: 'Languages',
    skills: [
      { name: 'HTML5', level: 98 },
      { name: 'CSS3 / SCSS', level: 95 },
      { name: 'JavaScript', level: 94 },
      { name: 'TypeScript', level: 90 },
    ],
  },
  {
    id: 'g2',
    title: 'Frameworks & UI',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 85 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Framer Motion', level: 88 },
    ],
  },
  {
    id: 'g3',
    title: '3D & Motion',
    skills: [
      { name: 'Three.js', level: 82 },
      { name: 'React Three Fiber', level: 80 },
      { name: 'GSAP', level: 85 },
      { name: 'WebGL Shaders', level: 65 },
    ],
  },
  {
    id: 'g4',
    title: 'Tooling & Deploy',
    skills: [
      { name: 'Vite', level: 92 },
      { name: 'Git / GitHub', level: 92 },
      { name: 'Vercel', level: 90 },
      { name: 'Figma', level: 85 },
    ],
  },
];

export default skillsData;
