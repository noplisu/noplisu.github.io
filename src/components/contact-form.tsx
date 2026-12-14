'use client';

import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { CV_PDF_PATH, profile } from '@/data/profile';

const fieldClass =
  'w-full px-4 py-3 rounded-lg border border-line bg-surface text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand/60 focus:border-transparent transition-shadow';
const labelClass = 'block text-sm font-medium text-ink mb-2';

export default function ContactForm() {
  const [state, handleSubmit] = useForm('xqkvozrr');

  return (
    <section id="contact-form" className="py-20 sm:py-24 border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-4">
            Let&apos;s talk about a role
          </h2>
          <p className="text-lg text-body leading-relaxed mb-8">
            Open to full-time remote roles in full-stack and AI engineering. Recruiters and hiring
            managers welcome.
          </p>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-muted">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="font-medium text-ink hover:text-brand-text transition-colors">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">CV</dt>
              <dd>
                <a href={CV_PDF_PATH} download className="font-medium text-ink hover:text-brand-text transition-colors">
                  Download PDF ↓
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Response time</dt>
              <dd className="font-medium text-ink">Usually within 24 hours</dd>
            </div>
          </dl>
        </div>

        {state.succeeded ? (
          <div className="self-start rounded-xl border border-line p-8" role="status">
            <h3 className="text-2xl font-semibold text-ink mb-3">Thanks, I&apos;ll reply soon</h3>
            <p className="text-body mb-6">
              I usually respond within 24 hours. Meanwhile you can browse selected work or download
              the CV.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 font-semibold">
              <a href={CV_PDF_PATH} download className="text-brand-text hover:underline">
                Download CV ↓
              </a>
              <a href="/#projects" className="text-brand-text hover:underline">
                Selected work →
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Your name
                </label>
                <input id="name" type="text" name="name" className={fieldClass} placeholder="Jane Smith" />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  className={fieldClass}
                  placeholder="jane@company.com"
                  required
                />
                <div className="text-red-500 text-sm mt-1" role="alert">
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="inquiry-type" className={labelClass}>
                  Inquiry type
                </label>
                <select id="inquiry-type" name="inquiry-type" className={fieldClass} defaultValue="job-opportunity">
                  <option value="job-opportunity">Job opportunity</option>
                  <option value="recruiter">Recruiter inquiry</option>
                  <option value="consulting">Consulting / contract</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="company" className={labelClass}>
                  Company <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="company"
                  type="text"
                  name="company"
                  className={fieldClass}
                  placeholder="Company or agency name"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                className={`${fieldClass} resize-y`}
                placeholder="Role, stack, location/remote, timeline, and anything else useful..."
                required
              />
              <div className="text-red-500 text-sm mt-1" role="alert">
                <ValidationError prefix="Message" field="message" errors={state.errors} />
              </div>
            </div>

            <button
              type="submit"
              disabled={state.submitting}
              className="inline-flex items-center px-6 py-3 rounded-lg bg-brand text-white font-semibold hover:bg-brand/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state.submitting ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" aria-hidden />
                  Sending...
                </>
              ) : (
                'Send message'
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
