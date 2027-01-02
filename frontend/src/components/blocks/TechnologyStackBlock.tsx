'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { TechnologyStackData } from '@/types/blocks';

export function TechnologyStackBlock({ data }: { data: TechnologyStackData }) {
  const groups = Array.isArray(data.groups) ? data.groups : [];
  const [activeIdx, setActiveIdx] = useState(0);
  const current = groups[activeIdx];

  return (
    <section className="bg-[#0a0b0e] py-12 text-[#f5f5f7] md:py-20">
      <Container>
        <SectionHeader
          eyebrow={data.eyebrow}
          heading={data.heading}
          subheading={data.subheading}
          theme="dark"
        />

        {groups.length > 0 && (
          <div className="mt-10">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Technology categories"
            >
              {groups.map((group, idx) => (
                <button
                  key={group.label}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-all cursor-pointer ${
                    idx === activeIdx
                      ? 'bg-[#4f7cff] text-white'
                      : 'border border-white/12 bg-white/4 text-[#9ba1ae] hover:bg-white/8 hover:text-white'
                  }`}
                >
                  {group.label}
                </button>
              ))}
            </div>

            {current && (
              <div
                role="tabpanel"
                className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {(Array.isArray(current.items) ? current.items : []).map((item, idx) => (
                  <div
                    key={`${item.name}-${idx}`}
                    className="rounded-2xl border border-white/10 bg-[#12141a] p-5 transition-colors hover:border-[#4f7cff]/40"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-semibold text-white">{item.name}</h3>
                      <span className="h-2 w-2 rounded-full bg-[#18d6a4]" aria-hidden="true" />
                    </div>
                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-[#9ba1ae]">{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
