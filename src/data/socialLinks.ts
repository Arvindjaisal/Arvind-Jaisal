/**
 * socialLinks.ts
 * ---------------------------------------------------------------------------
 * All external/social links. Edit this file to update GitHub, LinkedIn, email,
 * WhatsApp, Instagram and your portfolio URL across the entire site.
 *
 * `email` and `whatsapp` are turned into mailto: and wa.me/ URLs at runtime.
 * Empty strings are treated as "not configured" and the icon is hidden.
 * ---------------------------------------------------------------------------
 */

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'email' | 'whatsapp' | 'instagram' | 'twitter' | 'globe';
}

export interface ContactInfo {
  email: string;
  whatsapp: string; // international format, no '+', e.g. "919999999999"
  portfolio: string;
}

export const contactInfo: ContactInfo = {
  email: 'hello@arvindjaisal.dev',
  whatsapp: '910000000000',
  portfolio: 'https://arvindjaisal.dev',
};

const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Arvindjaisal',
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/arvind-jaisal',
    icon: 'linkedin',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/arvind.jaisal',
    icon: 'instagram',
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${contactInfo.email}`,
    icon: 'email',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: `https://wa.me/${contactInfo.whatsapp}`,
    icon: 'whatsapp',
  },
];

export default socialLinks;
