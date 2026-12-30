import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';
import type { CtaBannerData } from '@/types/blocks';

export function CtaBannerBlock({ data }: { data: CtaBannerData }) {
  const isAccent = data.variant === 'accent';

  return (
    <section className="bg-[#0a0b0e] py-20 text-[#f5f5f7] sm:py-24">
      <Container>
        <div
          className={`relative overflow-hidden rounded-3xl border px-8 py-16 text-center sm:px-14 sm:py-20 ${
            isAccent
              ? 'border-[#4f7cff]/40 bg-gradient-to-br from-[#2341a3] via-[#3459d6] to-[#1a2c6b]'
              : 'border-white/12 bg-[#12141a]'
          }`}
        >
          {data.eyebrow && (
            <Badge variant="dark" className="mb-5">
              {data.eyebrow}
            </Badge>
          )}
          {data.heading && (
            <h2 className="mx-auto max-w-3xl text-balance font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {data.heading}
            </h2>
          )}
          {data.body && (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#d6d9e0] sm:text-lg">
              {data.body}
            </p>
          )}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {data.primary_cta?.url && (
              <MagneticButton>
                <Button
                  href={data.primary_cta.url}
                  variant={isAccent ? 'secondary' : 'primary'}
                  size="lg"
                >
                  {data.primary_cta.title}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </MagneticButton>
            )}
            {data.secondary_cta?.url && (
              <Button href={data.secondary_cta.url} variant="ghost-dark" size="lg">
                {data.secondary_cta.title}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
