'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { StatisticsData } from '@/types/blocks';

gsap.registerPlugin(ScrollTrigger);

function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
}: {
  value: number | string;
  prefix?: string;
  suffix?: string;
}) {
  const num = typeof value === 'number' ? value : Number(String(value).replace(/[^\d.]/g, ''));
  const isNumeric = !Number.isNaN(num) && Number.isFinite(num) && num > 0;
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(isNumeric ? (reduced ? num : 0) : value);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!isNumeric || reduced || !elRef.current) return;
    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: num,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: elRef.current,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => setDisplay(Math.round(obj.val)),
      });
    }, elRef);
    return () => ctx.revert();
  }, [isNumeric, num, reduced]);

  return (
    <span ref={elRef} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function StatisticsBlock({ data }: { data: StatisticsData }) {
  const dark = data.variant !== 'light';
  const stats = Array.isArray(data.stats) ? data.stats : [];

  return (
    <section
      className={dark ? 'bg-[#0a0b0e] py-20 text-[#f5f5f7] sm:py-24' : 'bg-[#f6f5f1] py-20 text-[#111318] sm:py-24'}
    >
      <Container>
        <SectionHeader
          eyebrow={data.eyebrow}
          heading={data.heading}
          theme={dark ? 'dark' : 'light'}
          className="mb-12"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div
              key={`${stat.label}-${idx}`}
              className={`rounded-2xl border p-7 ${
                dark ? 'border-white/10 bg-[#12141a]' : 'border-black/10 bg-white'
              }`}
            >
              <div className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#4f7cff]">
                {stat.label}
              </div>
              {stat.description && (
                <p className={`mt-2 text-sm ${dark ? 'text-[#9ba1ae]' : 'text-[#555c68]'}`}>
                  {stat.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
