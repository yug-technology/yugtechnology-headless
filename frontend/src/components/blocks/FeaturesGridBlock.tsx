import { CheckCircle2, Layers, Shield, Sparkles, Zap } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { FeaturesGridData } from '@/types/blocks';

const ICONS = {
  zap: Zap,
  shield: Shield,
  layers: Layers,
  sparkles: Sparkles,
  check: CheckCircle2,
};

export function FeaturesGridBlock({ data }: { data: FeaturesGridData }) {
  const features = Array.isArray(data.features) ? data.features : [];

  return (
    <section className="bg-[#f6f5f1] py-12 text-[#111318] md:py-20">
      <Container>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} subheading={data.subheading} />

        {features.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feat, idx) => {
              const Icon = (feat.icon && ICONS[feat.icon as keyof typeof ICONS]) || Sparkles;
              const isWide = data.layout === 'bento' && idx === 0;
              return (
                <article
                  key={`${feat.title}-${idx}`}
                  className={`rounded-2xl border border-black/10 bg-white p-7 transition-shadow hover:shadow-[0_14px_36px_rgba(17,19,24,0.06)] ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4f7cff]/10 text-[#4f7cff]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {feat.metric && (
                      <span className="font-mono text-xs font-medium text-[#18d6a4]">{feat.metric}</span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight">{feat.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#555c68]">{feat.description}</p>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
