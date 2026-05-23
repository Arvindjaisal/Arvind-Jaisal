# Arvind Jaisal — Premium 3D Animated Portfolio

A high-end, production-ready, fully customizable portfolio template for frontend developers, designers and creative web agencies. Built with **React + Vite + TypeScript + Tailwind CSS + Framer Motion + GSAP + Three.js + React Three Fiber + Drei**.

> Designed as a **reusable client-portfolio template** — re-skin it for any client by editing only the data files in `src/data/`, swapping a few images, and tweaking theme colors. **Component code does not need to be touched** for routine customization.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Folder Structure](#3-folder-structure)
4. [Install](#4-install)
5. [Run Locally](#5-run-locally)
6. [Build for Production](#6-build-for-production)
7. [Preview Production Build](#7-preview-production-build)
8. [Deploy on GitHub](#8-deploy-on-github)
9. [Deploy on Vercel](#9-deploy-on-vercel)
10. [Add a Custom Domain](#10-add-a-custom-domain)
11. [Replace Portfolio Data](#11-replace-portfolio-data)
12. [Replace Profile Image](#12-replace-profile-image)
13. [Replace Project Images](#13-replace-project-images)
14. [Add a New Project](#14-add-a-new-project)
15. [Remove a Project](#15-remove-a-project)
16. [Change Client Details](#16-change-client-details)
17. [Change Theme Colors](#17-change-theme-colors)
18. [Replace Logo / Favicon](#18-replace-logo--favicon)
19. [Update Social Links](#19-update-social-links)
20. [Update SEO Settings](#20-update-seo-settings)
21. [Common Errors & Fixes](#21-common-errors--fixes)
22. [Deployment Troubleshooting](#22-deployment-troubleshooting)

---

## 1. Project Overview

A premium, dark-themed, 3D-animated single-page portfolio with the following sections:

1. Premium loading screen
2. Sticky responsive navbar
3. Hero section with 3D animated background
4. About section
5. Skills section
6. Services section
7. Projects section (with category filter + 3D tilt cards)
8. 3D interactive showcase (mouse-follow R3F scene)
9. Experience / stats counter section
10. Testimonials section
11. Contact form section (with validation)
12. Footer

Highlights:

- Glassmorphism UI, neon glow, animated gradients, custom cursor glow
- Floating 3D objects, parallax mouse follow, scroll-triggered reveals
- WebGL fallback if 3D is unsupported
- `prefers-reduced-motion` aware (animations gracefully disabled)
- SEO-ready (dynamic meta, OG, Twitter, robots.txt, sitemap.xml)
- Frontend-only contact form with validation, ready to plug into any form-handler endpoint
- Accessibility: skip link, focus rings, aria labels, keyboard-friendly nav

---

## 2. Tech Stack

| Concern        | Library                                       |
| -------------- | --------------------------------------------- |
| Framework      | React 18 + TypeScript                         |
| Build tool     | Vite 5                                        |
| Styling        | Tailwind CSS 3 (CSS-variable theming)         |
| Animation      | Framer Motion 11, GSAP 3 (available)          |
| 3D / WebGL     | Three.js, @react-three/fiber, @react-three/drei |
| Icons          | react-icons (Heroicons + Font Awesome 6)      |
| Hosting        | Vercel (zero-config) or any static host       |

---

## 3. Folder Structure

```
arvind-premium-3d-portfolio/
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── profile/        # profile-main.svg, profile-secondary.svg
│   │       ├── projects/       # project-1..6.svg
│   │       ├── backgrounds/    # hero-bg.svg, abstract-bg.svg, particles.svg
│   │       ├── logos/
│   │       └── icons/
│   ├── components/             # UI components — rarely edited
│   ├── data/                   # ⭐ EDIT HERE for client customization
│   │   ├── profileData.ts
│   │   ├── projectData.ts
│   │   ├── servicesData.ts
│   │   ├── skillsData.ts
│   │   ├── testimonialsData.ts
│   │   ├── socialLinks.ts
│   │   ├── seoData.ts
│   │   ├── statsData.ts
│   │   └── themeData.ts
│   ├── hooks/                  # useScrollAnimation, useReducedMotion
│   ├── styles/
│   │   └── globals.css
│   ├── utils/                  # seo.ts, validation.ts, assetUrl.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── README.md
```

---

## 4. Install

```bash
# 1. Clone the repo (or download the zip)
git clone https://github.com/<your-github>/arvind-premium-3d-portfolio.git
cd arvind-premium-3d-portfolio

# 2. Install dependencies (Node 18+ recommended; 20 or 22 works great)
npm install
```

(Alternatively: `pnpm install` or `yarn install`.)

---

## 5. Run Locally

```bash
npm run dev
```

The dev server starts on `http://localhost:5173` and opens automatically.

---

## 6. Build for Production

```bash
npm run build
```

This runs:
1. `tsc -b` → strict TypeScript type-check
2. `vite build` → optimized, hashed, code-split bundle in `dist/`

---

## 7. Preview Production Build

```bash
npm run preview
```

Serves `dist/` at `http://localhost:4173` so you can verify the production output before deploying.

---

## 8. Deploy on GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-github>/<your-repo>.git
git push -u origin main
```

The repo is now ready to be connected to Vercel, Netlify, Cloudflare Pages, or any static host.

---

## 9. Deploy on Vercel

1. Visit <https://vercel.com/new> and **Import** your GitHub repo.
2. Vercel auto-detects Vite. Settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
3. Click **Deploy**. Done.

The included `vercel.json` sets:
- SPA fallback rewrite (so deep links work)
- Long cache for hashed `/assets/*`
- Sane security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)

---

## 10. Add a Custom Domain

1. In your Vercel project → **Settings → Domains → Add**.
2. Enter your domain (e.g. `arvindjaisal.dev`).
3. In your DNS provider, add the records Vercel shows:
   - For an **apex domain** (`example.com`): `A` record → `76.76.21.21`
   - For a **www** subdomain: `CNAME` → `cname.vercel-dns.com`
4. Wait a few minutes for DNS to propagate. Vercel auto-provisions HTTPS.
5. Update `seoData.canonicalUrl` and the `<loc>` entries in `public/sitemap.xml` and the URL in `public/robots.txt` to match the new domain.

---

## 11. Replace Portfolio Data

Everything visible on the site is sourced from `src/data/*.ts`. **Do not edit components for routine changes.**

| Data file              | Controls                                                |
| ---------------------- | ------------------------------------------------------- |
| `profileData.ts`       | Name, role, tagline, hero copy, about copy, images      |
| `projectData.ts`       | Project list (all 6+ project cards)                     |
| `servicesData.ts`      | Services grid                                           |
| `skillsData.ts`        | Skills + skill levels grouped                           |
| `testimonialsData.ts`  | Testimonials                                            |
| `statsData.ts`         | Counter values & labels                                 |
| `socialLinks.ts`       | Social URLs, contact email, WhatsApp number             |
| `seoData.ts`           | Page title, meta description, OG, Twitter card data     |
| `themeData.ts`         | Dark/light brand color palettes                         |

Each file has typed exports and inline JSDoc comments — your IDE will autocomplete fields.

---

## 12. Replace Profile Image

1. Drop your image file into `src/assets/images/profile/`. Recommended:
   - `profile-main.webp` — 4:5 portrait, ~1040×1300, < 200 KB
   - `profile-secondary.webp` — 4:5, used in About section
2. Open `src/data/profileData.ts` and update:
   ```ts
   hero: {
     image: '/src/assets/images/profile/profile-main.webp', // ← change extension
     imageAlt: 'Photo of <Client Name>',
     ...
   },
   about: {
     image: '/src/assets/images/profile/profile-secondary.webp',
     imageAlt: 'Workspace photo',
     ...
   },
   ```
3. Save — Vite hot-reloads. The `assetUrl()` helper resolves the path to the correct hashed bundle URL automatically.

> If a path can't be resolved, a built-in SVG fallback is shown — the page never breaks.

---

## 13. Replace Project Images

1. Drop your images into `src/assets/images/projects/` (any of `.svg .webp .png .jpg .avif`).
2. In `src/data/projectData.ts`, update each project's `image` to point at your new file:
   ```ts
   {
     id: 'p1',
     title: 'My Project',
     image: '/src/assets/images/projects/project-1.webp',
     imageAlt: 'My Project mockup',
     ...
   }
   ```
3. Recommended size: **800×500** at most, < 200 KB. WebP/AVIF preferred.

---

## 14. Add a New Project

Open `src/data/projectData.ts` and append an object to the `projectData` array:

```ts
{
  id: 'p7',                         // unique
  title: 'New Project Title',
  slug: 'new-project-title',
  description: 'Short one-line description.',
  longDescription: 'Long-form description for case studies.',
  category: 'SaaS · Dashboard',
  techStack: ['React', 'TypeScript', 'Tailwind CSS'],
  image: '/src/assets/images/projects/project-7.webp',
  imageAlt: 'New project mockup',
  liveDemoUrl: 'https://example.com',
  githubUrl: 'https://github.com/<you>/<repo>',
  featured: true,
  year: 2025,
}
```

The Projects section grid + filter pills update automatically.

---

## 15. Remove a Project

Delete its entry from `projectData.ts`. That's it. No other file touches required.

---

## 16. Change Client Details

Open `src/data/profileData.ts` and edit:

```ts
name: 'Jane Doe',
shortName: 'Jane',
role: 'Senior Full-Stack Engineer',
tagline: 'I design and ship modern, premium digital products.',
location: 'Berlin · Remote',
availability: 'available',
availabilityLabel: 'Available for senior contracts',
```

The new identity propagates everywhere automatically (loader, navbar, hero, footer, etc.).

---

## 17. Change Theme Colors

Open `src/data/themeData.ts`. Each palette entry is a **space-separated RGB triplet** (no `rgb()` wrapper) so it works with Tailwind's `<alpha-value>` syntax.

```ts
dark: {
  brand: '124 92 255',        // primary brand (violet)
  brandAccent: '34 211 238',  // accent (cyan)
  brandGlow: '124 92 255',    // glow color
  // ...
}
```

You can also switch the default mode:

```ts
defaultMode: 'light', // or 'dark'
```

For deeper theming, edit `tailwind.config.js` (font families, animations, custom keyframes).

---

## 18. Replace Logo / Favicon

- **Favicon**: replace `public/favicon.svg`. Keep the same filename for zero config.
- **In-app logo mark**: the navbar/footer use the first letter of `profileData.shortName` inside a gradient square. To use a real SVG logo instead, drop it into `src/assets/images/logos/` and update `Navbar.tsx` + `Footer.tsx` to render the image instead of the letter.

---

## 19. Update Social Links

Open `src/data/socialLinks.ts`:

```ts
export const contactInfo = {
  email: 'hello@yourdomain.com',
  whatsapp: '919999999999',          // intl. format, no '+'
  portfolio: 'https://yourdomain.com',
};

const socialLinks = [
  { id: 'github',   label: 'GitHub',   href: 'https://github.com/<you>',     icon: 'github' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/<you>', icon: 'linkedin' },
  // ...
];
```

Empty/`'#'` hrefs are filtered out automatically — your footer stays clean.

Available icon keys: `github`, `linkedin`, `email`, `whatsapp`, `instagram`, `twitter`, `globe`.

---

## 20. Update SEO Settings

Open `src/data/seoData.ts`:

```ts
title: 'Jane Doe — Senior Full-Stack Engineer',
description: '…',
keywords: ['Jane Doe', 'Full-Stack Engineer', '…'],
canonicalUrl: 'https://yourdomain.com',
ogImage: 'https://yourdomain.com/og.png',  // 1200×630 recommended
twitterImage: 'https://yourdomain.com/og.png',
twitterHandle: '@yourhandle',
themeColor: '#0b0b12',
```

Also update:
- `public/robots.txt` → the `Sitemap:` URL
- `public/sitemap.xml` → the `<loc>` entries

---

## 21. Common Errors & Fixes

**`npm install` fails with EACCES / permission errors**
→ Don't use `sudo`. Run `npm config get prefix` and ensure it's a directory you own. Or use `nvm`/`fnm`.

**`Cannot find module '@/...'` in your editor**
→ Restart the TypeScript server in your IDE. The `@/*` path alias is defined in both `tsconfig.json` and `vite.config.ts`.

**`tsc` complains about `JSX is not defined`**
→ Already handled — we use a typed string union for heading levels, not the global JSX namespace. If you add new code, prefer `import type { MouseEvent, ReactNode } from 'react';` over `React.MouseEvent`.

**WebGL / 3D scene shows a "fallback" message**
→ Normal on devices without WebGL or when the user has `prefers-reduced-motion: reduce`. The site stays fully functional.

**Images don't appear**
→ Verify the path in the data file points at a file that exists in `src/assets/images/...`. The helper `src/utils/assetUrl.ts` will fall back to a placeholder SVG if the path isn't found.

**Tailwind classes seem ignored**
→ Make sure your file is in the `content` glob in `tailwind.config.js`. New folders under `src/` are matched by `./src/**/*.{ts,tsx,js,jsx}`.

**Form submission "succeeds" but I never receive emails**
→ The contact form runs in **local-only mode** unless `VITE_CONTACT_ENDPOINT` is set in `.env`. Plug in any public form-handler URL (Formspree, Web3Forms, Getform, your own API) and re-build.

---

## 22. Deployment Troubleshooting

**Vercel build fails with "Module not found"**
→ Ensure all referenced images exist on disk and the path matches exactly (case-sensitive on Linux).

**404 on deep links after deploy**
→ The included `vercel.json` rewrites all paths to `/index.html` for SPA routing. If you removed it, restore it.

**Custom domain shows "DNS_PROBE_FINISHED_NXDOMAIN"**
→ DNS hasn't propagated yet. Allow 5–30 minutes, then check `dig <domain>` or <https://dnschecker.org>.

**Mixed content / HTTPS issues**
→ Make sure all `seoData.ts` URLs and any social hrefs use `https://`.

**Stale assets after deploy**
→ Hashed `/assets/*` are cached for a year (set in `vercel.json`). New deploys produce new hashes, so users will get the new files. If you serve a non-hashed file from `/public`, hard-refresh with `Ctrl+Shift+R`.

---

## License

This template is licensed for use as a personal/client portfolio. You're free to fork, customize, and ship.

---

Built with ♥ for **Arvind Jaisal — Frontend Developer & Creative Web Designer**.
