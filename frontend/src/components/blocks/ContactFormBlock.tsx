'use client';

import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { useSubmitContactMutation } from '@/services/wpApi';
import type { ContactFormBlockData } from '@/types/blocks';

function toLines(val: unknown): string[] {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') return val.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  return [];
}

export function ContactFormBlock({ data }: { data: ContactFormBlockData }) {
  const [submitContact, { isLoading }] = useSubmitContactMutation();
  const startedAtRef = useRef<number>(Date.now());
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const parsedServices = toLines(data.service_options);
  const services = parsedServices.length
    ? parsedServices
    : [
        'WordPress Custom Theme',
        'ACF & Gutenberg Blocks',
        'Headless WordPress',
        'Elementor / Elementor Pro',
        'Webflow Development',
        'Shopify Development',
        'MERN Stack / Node.js',
        'Next.js / React.js',
        'Custom Web Application',
      ];

  const parsedBudgets = toLines(data.budget_options);
  const budgets = parsedBudgets.length
    ? parsedBudgets
    : ['Under $5k', '$5k – $15k', '$15k – $30k', '$30k+'];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);
    setFieldErrors({});

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get('name') ?? '').trim(),
      email: String(fd.get('email') ?? '').trim(),
      company: String(fd.get('company') ?? '').trim(),
      service: String(fd.get('service') ?? '').trim(),
      budget: String(fd.get('budget') ?? '').trim(),
      message: String(fd.get('message') ?? '').trim(),
      website: String(fd.get('website') ?? '').trim(), // honeypot
      startedAt: startedAtRef.current,
    };

    try {
      const res = await submitContact(payload).unwrap();
      if (res.success) {
        setFeedback({ type: 'success', message: data.success_message || res.message });
        e.currentTarget.reset();
      } else {
        setFieldErrors(res.errors ?? {});
        setFeedback({ type: 'error', message: res.message });
      }
    } catch {
      setFeedback({
        type: 'error',
        message: 'Could not reach the server. Please verify the WordPress API endpoint is running.',
      });
    }
  };

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <Container size="narrow">
        <SectionHeader
          eyebrow={data.eyebrow}
          heading={data.heading}
          subheading={data.description}
          align="center"
          className="mb-12"
        />

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-black/10 bg-white p-7 shadow-[0_20px_60px_rgba(17,19,24,0.05)] sm:p-10"
          noValidate
        >
          {/* Honeypot anti-spam field */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website-hp">Website</label>
            <input id="website-hp" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
                Full Name *
              </label>
              <input
                id="contact-name"
                name="name"
                required
                className="w-full rounded-xl border border-black/15 bg-[#f6f5f1] px-4 py-3 text-sm outline-none focus:border-[#4f7cff] focus:ring-2 focus:ring-[#4f7cff]/20"
              />
              {fieldErrors.name && <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
                Work Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                className="w-full rounded-xl border border-black/15 bg-[#f6f5f1] px-4 py-3 text-sm outline-none focus:border-[#4f7cff] focus:ring-2 focus:ring-[#4f7cff]/20"
              />
              {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>}
            </div>

            <div>
              <label htmlFor="contact-company" className="mb-1.5 block text-sm font-medium">
                Company
              </label>
              <input
                id="contact-company"
                name="company"
                className="w-full rounded-xl border border-black/15 bg-[#f6f5f1] px-4 py-3 text-sm outline-none focus:border-[#4f7cff] focus:ring-2 focus:ring-[#4f7cff]/20"
              />
            </div>

            <div>
              <label htmlFor="contact-service" className="mb-1.5 block text-sm font-medium">
                Service Needed
              </label>
              <select
                id="contact-service"
                name="service"
                className="w-full rounded-xl border border-black/15 bg-[#f6f5f1] px-4 py-3 text-sm outline-none focus:border-[#4f7cff] focus:ring-2 focus:ring-[#4f7cff]/20"
              >
                <option value="">Select a service…</option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="contact-budget" className="mb-1.5 block text-sm font-medium">
              Estimated Budget
            </label>
            <select
              id="contact-budget"
              name="budget"
              className="w-full rounded-xl border border-black/15 bg-[#f6f5f1] px-4 py-3 text-sm outline-none focus:border-[#4f7cff] focus:ring-2 focus:ring-[#4f7cff]/20"
            >
              <option value="">Select a range…</option>
              {budgets.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5">
            <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
              Project Details *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              className="w-full rounded-xl border border-black/15 bg-[#f6f5f1] px-4 py-3 text-sm outline-none focus:border-[#4f7cff] focus:ring-2 focus:ring-[#4f7cff]/20"
            />
            {fieldErrors.message && <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>}
          </div>

          {feedback && (
            <div
              role={feedback.type === 'error' ? 'alert' : 'status'}
              className={`mt-5 flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {feedback.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              <span>{feedback.message}</span>
            </div>
          )}

          <div className="mt-7">
            <Button type="submit" size="lg" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  {data.submit_label || 'Send Inquiry'}
                  <Send className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        </form>
      </Container>
    </section>
  );
}
