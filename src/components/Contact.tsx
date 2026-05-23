/**
 * Contact.tsx
 * ---------------------------------------------------------------------------
 * Professional contact form with frontend-only validation (see
 * src/utils/validation.ts).
 *
 * Behavior:
 *  - Validates name/email/projectType/budget/message
 *  - Shows inline errors + global success/error banner
 *  - If VITE_CONTACT_ENDPOINT is set, POSTs JSON to that URL.
 *    Otherwise runs in safe local-only mode (logs nothing, "delivered" UX).
 *  - No secret keys are stored or required — endpoint URL is public.
 * ---------------------------------------------------------------------------
 */

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineMail,
  HiOutlineLocationMarker,
  HiOutlineGlobe,
  HiCheck,
  HiX,
} from 'react-icons/hi';
import {
  validateContactForm,
  sanitize,
  type ContactFormErrors,
  type ContactFormValues,
} from '@/utils/validation';
import profileData from '@/data/profileData';
import { contactInfo } from '@/data/socialLinks';
import SectionHeader from './SectionHeader';

const PROJECT_TYPES = [
  'Portfolio Website',
  'Landing Page',
  'SaaS Dashboard',
  'E-commerce',
  'Custom Web App',
  'Other',
];

const BUDGETS = [
  'Under $500',
  '$500 – $1,500',
  '$1,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

const initial: ContactFormValues = {
  name: '',
  email: '',
  projectType: '',
  budget: '',
  message: '',
};

export default function Contact() {
  const [values, setValues] = useState<ContactFormValues>(initial);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const update = <K extends keyof ContactFormValues>(key: K, val: string) => {
    setValues((v) => ({ ...v, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned: ContactFormValues = {
      name: sanitize(values.name),
      email: sanitize(values.email),
      projectType: sanitize(values.projectType),
      budget: sanitize(values.budget),
      message: sanitize(values.message),
    };

    const v = validateContactForm(cleaned);
    setErrors(v);
    if (Object.keys(v).length > 0) {
      setStatus('idle');
      return;
    }

    setStatus('submitting');

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(cleaned),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
      } else {
        // No backend configured — simulate a short async send for UX.
        await new Promise((r) => setTimeout(r, 700));
      }
      setStatus('success');
      setValues(initial);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something premium"
          subtitle="Tell me about your project and I'll get back within one business day."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="glass h-full p-7">
              <h3 className="font-display text-xl font-semibold text-ink">
                Get in touch
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Available for freelance projects and remote contracts worldwide.
              </p>

              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-brand/10 text-brand">
                    <HiOutlineMail size={18} />
                  </span>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="link-underline text-ink hover:text-brand"
                  >
                    {contactInfo.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-brand/10 text-brand">
                    <HiOutlineLocationMarker size={18} />
                  </span>
                  <span className="text-ink-muted">{profileData.location}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-brand/10 text-brand">
                    <HiOutlineGlobe size={18} />
                  </span>
                  <a
                    href={contactInfo.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-ink hover:text-brand"
                  >
                    {contactInfo.portfolio.replace(/^https?:\/\//, '')}
                  </a>
                </li>
              </ul>

              <div className="mt-8 rounded-2xl border border-brand/30 bg-brand/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-brand">
                  Response time
                </p>
                <p className="mt-1 text-sm text-ink">Within 24 hours, Mon–Fri</p>
              </div>
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form onSubmit={onSubmit} noValidate className="glass space-y-5 p-7">
              {/* Status banners */}
              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300"
                >
                  <HiCheck /> Message sent. Thanks — I&apos;ll be in touch shortly.
                </div>
              )}
              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                >
                  <HiX /> Something went wrong. Please try again or email me directly.
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field
                  id="name"
                  label="Name"
                  value={values.name}
                  onChange={(v) => update('name', v)}
                  error={errors.name}
                  autoComplete="name"
                  required
                />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  value={values.email}
                  onChange={(v) => update('email', v)}
                  error={errors.email}
                  autoComplete="email"
                  required
                />

                <Select
                  id="projectType"
                  label="Project Type"
                  value={values.projectType}
                  onChange={(v) => update('projectType', v)}
                  error={errors.projectType}
                  options={PROJECT_TYPES}
                  required
                />
                <Select
                  id="budget"
                  label="Budget"
                  value={values.budget}
                  onChange={(v) => update('budget', v)}
                  error={errors.budget}
                  options={BUDGETS}
                  required
                />
              </div>

              <TextArea
                id="message"
                label="Project details"
                value={values.message}
                onChange={(v) => update('message', v)}
                error={errors.message}
                required
              />

              <div className="flex items-center justify-between gap-4 pt-2">
                <p className="text-xs text-ink-dim">
                  By submitting, you agree to be contacted about your project.
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Inputs (typed) ---------------------------- */

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  required,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink-muted">
        {label}
        {required && <span className="text-brand"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-ink placeholder:text-ink-dim outline-none transition-all focus:border-brand/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-brand/30"
      />
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  error,
  options,
  required,
}: FieldProps & { options: string[] }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink-muted">
        {label}
        {required && <span className="text-brand"> *</span>}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-ink outline-none transition-all focus:border-brand/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-brand/30"
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-bg-card">
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

function TextArea({ id, label, value, onChange, error, required }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs uppercase tracking-[0.2em] text-ink-muted">
        {label}
        {required && <span className="text-brand"> *</span>}
      </label>
      <textarea
        id={id}
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-ink placeholder:text-ink-dim outline-none transition-all focus:border-brand/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-brand/30"
        placeholder="Tell me about your project, goals, and timeline…"
      />
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
