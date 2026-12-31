'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { TestimonialsData } from '@/types/blocks';

export function TestimonialsBlock({ data }: { data: TestimonialsData }) {
  const items = Array.isArray(data.testimonials) ? data.testimonials : [];
  const [index, setIndex] = useState(0);

  if (items.length === 0) return null;

  const isCarousel = data.layout === 'carousel' && items.length > 1;
  const active = items[index];

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <Container>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} className="mb-12" />

        {isCarousel ? (
          <div className="rounded-3xl border border-black/10 bg-white p-8 sm:p-12">
            <div className="mb-5 flex gap-1 text-[#4f7cff]">
              {Array.from({ length: active.rating || 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
              “{active.quote}”
            </blockquote>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/8 pt-6">
              <div>
                <div className="font-semibold text-[#111318]">{active.author}</div>
                <div className="text-sm text-[#555c68]">
                  {[active.role, active.company].filter(Boolean).join(' · ')}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/12 transition-colors hover:bg-black/5 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setIndex((prev) => (prev + 1) % items.length)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/12 transition-colors hover:bg-black/5 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <figure key={`${item.author}-${idx}`} className="flex flex-col rounded-2xl border border-black/10 bg-white p-7">
                <div className="mb-4 flex gap-1 text-[#4f7cff]">
                  {Array.from({ length: item.rating || 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-sm leading-relaxed text-[#2a2f3a]">“{item.quote}”</blockquote>
                <figcaption className="mt-auto border-t border-black/8 pt-5 text-sm">
                  <div className="font-semibold text-[#111318]">{item.author}</div>
                  <div className="text-[#555c68]">{[item.role, item.company].filter(Boolean).join(' · ')}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
