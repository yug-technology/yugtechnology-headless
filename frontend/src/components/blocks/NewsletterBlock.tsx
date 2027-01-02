'use client';

import { useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { useSubmitNewsletterMutation } from '@/services/wpApi';
import type { NewsletterBlockData } from '@/types/blocks';

export function NewsletterBlock({ data }: { data: NewsletterBlockData }) {
  const [submitNewsletter, { isLoading }] = useSubmitNewsletterMutation();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      const res = await submitNewsletter({ email }).unwrap();
      setStatus({ ok: res.success, msg: res.message });
      if (res.success) setEmail('');
    } catch {
      setStatus({ ok: false, msg: 'Subscription failed. Please verify the API connection.' });
    }
  };

  return (
    <section className="bg-[#0a0b0e] py-12 text-[#f5f5f7]">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#12141a] p-8 md:flex-row md:items-center">
          <div className="max-w-lg">
            {data.heading && <h2 className="text-2xl font-semibold">{data.heading}</h2>}
            {data.description && <p className="mt-2 text-sm text-[#9ba1ae]">{data.description}</p>}
          </div>

          <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={data.placeholder || 'you@company.com'}
              className="flex-1 rounded-full border border-white/15 bg-[#0a0b0e] px-5 py-3 text-sm text-white placeholder:text-[#6f7685] outline-none focus:border-[#4f7cff]"
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : data.button_label || 'Subscribe'}
            </Button>
          </form>
        </div>
        {status && (
          <p className={`mt-3 text-right text-xs ${status.ok ? 'text-[#18d6a4]' : 'text-amber-400'}`}>
            {status.msg}
          </p>
        )}
      </Container>
    </section>
  );
}
