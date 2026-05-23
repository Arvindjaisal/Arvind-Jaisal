/**
 * themeData.ts
 * ---------------------------------------------------------------------------
 * Central theme: dark + light variants. Values are space-separated RGB
 * triplets (no `rgb()` wrapper) so they slot into Tailwind's `<alpha-value>`
 * convention defined in tailwind.config.js.
 *
 * The values here are written to CSS variables on <html> at app startup
 * (see src/utils/seo.ts → applyTheme()).
 * ---------------------------------------------------------------------------
 */

export interface ThemePalette {
  bg: string;
  bgSoft: string;
  bgCard: string;
  ink: string;
  inkMuted: string;
  inkDim: string;
  brand: string;
  brandAccent: string;
  brandGlow: string;
  border: string;
}

export interface ThemeConfig {
  defaultMode: 'dark' | 'light';
  dark: ThemePalette;
  light: ThemePalette;
}

const themeData: ThemeConfig = {
  defaultMode: 'dark',
  dark: {
    bg: '11 11 18', // #0b0b12
    bgSoft: '17 18 28', // #11121c
    bgCard: '22 23 36', // #161724
    ink: '237 240 255', // soft white
    inkMuted: '178 184 210',
    inkDim: '120 126 150',
    brand: '124 92 255', // violet
    brandAccent: '34 211 238', // cyan
    brandGlow: '124 92 255',
    border: '46 49 76',
  },
  light: {
    bg: '247 247 252',
    bgSoft: '255 255 255',
    bgCard: '255 255 255',
    ink: '17 18 28',
    inkMuted: '70 74 96',
    inkDim: '120 126 150',
    brand: '99 70 230',
    brandAccent: '6 168 192',
    brandGlow: '99 70 230',
    border: '220 224 236',
  },
};

export default themeData;
