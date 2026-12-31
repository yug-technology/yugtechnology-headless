'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildFaqSchema } from '@/lib/schema';
import type { FaqAccordionData } from '@/types/blocks';

export function FaqAccordionBlock({ data }: { data: FaqAccordionData }) {
  const faqs = Array.isArray(data.faqs) ? data.faqs : [];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      {data.enable_schema !== false && <JsonLd data={buildFaqSchema(faqs)} />}
      <Container size="narrow">
        <SectionHeader
          eyebrow={data.eyebrow}
          heading={data.heading}
          subheading={data.subheading}
          align="center"
          className="mb-12"
        />

        <div className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={`${faq.question}-${idx}`} className="px-6 py-5 sm:px-8">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left font-display text-lg font-medium text-[#111318] cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-[#4f7cff] transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="wp-prose pt-3 text-sm leading-relaxed text-[#555c68]"
                        dangerouslySetInnerHTML={{ __html: faq.answer }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
