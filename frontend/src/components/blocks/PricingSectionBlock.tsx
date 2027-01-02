'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import type { PricingSectionData } from '@/types/blocks';

function toLines(val: unknown): string[] {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') return val.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  return [];
}

export function PricingSectionBlock({ data }: { data: PricingSectionData }) {
  const [yearly, setYearly] = useState(false);
  const tiers = Array.isArray(data.tiers) ? data.tiers : [];

  return (
    <section className="bg-[#f6f5f1] py-12 text-[#111318] md:py-20">
      <Container>
        <SectionHeader
          eyebrow={data.eyebrow}
          heading={data.heading}
          subheading={data.subheading}
          align="center"
        />

        {data.billing_toggle && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className={`text-sm ${!yearly ? 'font-semibold text-[#111318]' : 'text-[#555c68]'}`}>
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={yearly}
              onClick={() => setYearly((v) => !v)}
              className={`relative h-7 w-12 rounded-full transition-colors cursor-pointer ${
                yearly ? 'bg-[#4f7cff]' : 'bg-black/20'
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${
                  yearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm ${yearly ? 'font-semibold text-[#111318]' : 'text-[#555c68]'}`}>
              Annual
            </span>
          </div>
        )}

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, idx) => (
            <article
              key={`${tier.name}-${idx}`}
              className={`flex flex-col rounded-2xl border p-8 ${
                tier.highlighted
                  ? 'border-[#4f7cff] bg-[#0a0b0e] text-[#f5f5f7] shadow-[0_24px_60px_rgba(79,124,255,0.18)]'
                  : 'border-black/10 bg-white text-[#111318]'
              }`}
            >
              <h3 className="text-xl font-semibold">{tier.name}</h3>
              <div className="mt-4 font-display text-4xl font-semibold">
                {yearly && tier.yearly_price ? tier.yearly_price : tier.price}
              </div>
              <p className={`mt-2 text-sm ${tier.highlighted ? 'text-[#9ba1ae]' : 'text-[#555c68]'}`}>
                {tier.description}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {toLines(tier.features).map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#18d6a4]" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              {tier.cta?.url && (
                <div className="mt-auto pt-8">
                  <Button
                    href={tier.cta.url}
                    variant={tier.highlighted ? 'primary' : 'ghost-light'}
                    className="w-full"
                  >
                    {tier.cta.title}
                  </Button>
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
