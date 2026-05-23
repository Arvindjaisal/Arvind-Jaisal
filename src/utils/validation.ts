/**
 * validation.ts
 * ---------------------------------------------------------------------------
 * Lightweight, dependency-free form validation for the Contact form.
 * - Pure functions, no React, easy to unit-test.
 * - Sanitization is conservative: trims and strips control chars only.
 * - Email regex is the WHATWG-spec subset used by <input type="email">.
 * ---------------------------------------------------------------------------
 */

export interface ContactFormValues {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_RE =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

/** Strip control chars and collapse trim — does NOT escape HTML. */
export function sanitize(input: string): string {
  // eslint-disable-next-line no-control-regex
  return input.replace(/[\u0000-\u001F\u007F]/g, '').trim();
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  return EMAIL_RE.test(email);
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const name = sanitize(values.name);
  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Name is too short.';
  else if (name.length > 80) errors.name = 'Name is too long.';

  const email = sanitize(values.email);
  if (!email) errors.email = 'Please enter your email.';
  else if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';

  const projectType = sanitize(values.projectType);
  if (!projectType) errors.projectType = 'Please choose a project type.';

  const budget = sanitize(values.budget);
  if (!budget) errors.budget = 'Please choose a budget range.';

  const message = sanitize(values.message);
  if (!message) errors.message = 'Please write a short message.';
  else if (message.length < 10) errors.message = 'Message is too short (min 10 chars).';
  else if (message.length > 4000) errors.message = 'Message is too long (max 4000 chars).';

  return errors;
}
