/**
 * assetUrl.ts
 * ---------------------------------------------------------------------------
 * Resolves data-file image paths like `/src/assets/images/projects/x.svg`
 * to real, bundled, hash-named URLs at build time using Vite's
 * `import.meta.glob` API.
 *
 * Why: data files (e.g. profileData.ts, projectData.ts) reference image
 * paths as plain strings so they're easy to edit. But Vite needs an actual
 * import for assets to be tracked, hashed, and served correctly in production.
 * This helper bridges those two worlds.
 *
 * Usage in components:
 *   <img src={assetUrl(project.image)} alt={project.imageAlt} />
 * ---------------------------------------------------------------------------
 */

// Eagerly imports every image under src/assets/images/** as a URL string.
// This works in dev AND in production builds (Vite hashes the file names).
const assetMap = import.meta.glob('/src/assets/images/**/*.{svg,webp,png,jpg,jpeg,gif,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

// 1×1 transparent SVG used as a final visual fallback.
const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1a1b2c"/>
          <stop offset="1" stop-color="#0b0b12"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <text x="50%" y="50%" fill="#7c5cff" font-family="system-ui" font-size="22" text-anchor="middle" dominant-baseline="middle">Image placeholder</text>
    </svg>`
  );

export function assetUrl(path: string | undefined | null): string {
  if (!path) return FALLBACK_SVG;
  // External URL — pass through.
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  // Public folder path — pass through.
  if (path.startsWith('/') && !path.startsWith('/src/')) return path;
  // Bundled asset — look up in the eager glob map.
  return assetMap[path] || FALLBACK_SVG;
}

export const assetFallback = FALLBACK_SVG;
