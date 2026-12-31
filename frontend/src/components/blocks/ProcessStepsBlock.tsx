import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { ProcessStepsData } from '@/types/blocks';

function toLines(val: unknown): string[] {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') return val.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  return [];
}

export function ProcessStepsBlock({ data }: { data: ProcessStepsData }) {
  const steps = Array.isArray(data.steps) ? data.steps : [];

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <Container>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} subheading={data.subheading} />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => {
            const deliverables = toLines(step.deliverables);
            return (
              <div
                key={`${step.title}-${idx}`}
                className="relative flex flex-col rounded-2xl border border-black/10 bg-white p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-2xl font-semibold text-[#4f7cff]">
                    {step.number || String(idx + 1).padStart(2, '0')}
                  </span>
                  {step.duration && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#555c68]">
                      {step.duration}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#555c68]">{step.description}</p>
                {deliverables.length > 0 && (
                  <ul className="mt-5 space-y-1.5 border-t border-black/8 pt-4 font-mono text-[11px] text-[#444a55]">
                    {deliverables.map((d, dIdx) => (
                      <li key={dIdx}>• {d}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
