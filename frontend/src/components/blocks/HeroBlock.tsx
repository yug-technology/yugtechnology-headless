'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { MediaImage } from '@/components/ui/MediaImage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { HeroData } from '@/types/blocks';

export function HeroBlock({ data }: { data: HeroData }) {
  const rootRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-item]', {
        opacity: 0,
        y: 30,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-[#0a0b0e] pb-20 pt-20 text-[#f5f5f7] sm:pb-28 sm:pt-28"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(79,124,255,0.22),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,#000,transparent)]"
      />

      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          {data.eyebrow && (
            <div data-hero-item className="mb-6 inline-flex">
              <Badge variant="dark">
                <span className="h-1.5 w-1.5 rounded-full bg-[#18d6a4]" aria-hidden="true" />
                {data.eyebrow}
              </Badge>
            </div>
          )}

          {data.headline && (
            <h1
              data-hero-item
              className="text-balance font-display text-4xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl"
            >
              {data.headline}
            </h1>
          )}

          {data.subheadline && (
            <p
              data-hero-item
              className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-[#9ba1ae] sm:text-lg"
            >
              {data.subheadline}
            </p>
          )}

          {(data.primary_cta?.url || data.secondary_cta?.url) && (
            <div data-hero-item className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {data.primary_cta?.url && (
                <MagneticButton>
                  <Button href={data.primary_cta.url} target={data.primary_cta.target} size="lg">
                    {data.primary_cta.title}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </MagneticButton>
              )}
              {data.secondary_cta?.url && (
                <Button
                  href={data.secondary_cta.url}
                  target={data.secondary_cta.target}
                  variant="ghost-dark"
                  size="lg"
                >
                  {data.secondary_cta.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          )}

          {Array.isArray(data.metrics) && data.metrics.length > 0 && (
            <div
              data-hero-item
              className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
            >
              {data.metrics.map((m, idx) => (
                <div key={idx} className="text-center">
                  <div className="font-display text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                    {m.value}
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9ba1ae]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {data.image?.url && (
          <div
            data-hero-item
            className="mx-auto mt-16 max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#12141a] shadow-[0_30px_100px_rgba(0,0,0,0.6)]"
          >
            <MediaImage media={data.image} priority sizes="(max-width: 1024px) 100vw, 1024px" />
          </div>
        )}
      </Container>
    </section>
  );
}
