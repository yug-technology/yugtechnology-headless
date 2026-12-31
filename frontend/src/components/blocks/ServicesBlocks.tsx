import Link from 'next/link';
import { ArrowUpRight, Blocks, Code2, Cpu, Globe, Layers, ShoppingBag } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import type { ServiceCardData, ServicesGridData } from '@/types/blocks';

const ICON_MAP = {
  'code-2': Code2,
  layers: Layers,
  'shopping-bag': ShoppingBag,
  globe: Globe,
  cpu: Cpu,
  blocks: Blocks,
};

function renderServiceIcon(name?: string) {
  const Icon = (name && ICON_MAP[name as keyof typeof ICON_MAP]) || Code2;
  return <Icon className="h-5 w-5" aria-hidden="true" />;
}

export function ServiceCardBlock({ data }: { data: ServiceCardData }) {
  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
        data.featured
          ? 'border-[#4f7cff]/40 bg-[#0a0b0e] text-[#f5f5f7] shadow-[0_20px_50px_rgba(79,124,255,0.12)]'
          : 'border-black/10 bg-white text-[#111318] hover:border-[#4f7cff]/40 hover:shadow-[0_16px_40px_rgba(17,19,24,0.08)]'
      }`}
    >
      <div className="mb-5 flex items-center justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
            data.featured ? 'bg-[#4f7cff]/20 text-[#7ea0ff]' : 'bg-[#4f7cff]/10 text-[#4f7cff]'
          }`}
        >
          {renderServiceIcon(data.icon)}
        </div>
        {data.badge && <Badge variant={data.featured ? 'mint' : 'light'}>{data.badge}</Badge>}
      </div>

      <h3 className="text-xl font-semibold tracking-tight">{data.title}</h3>
      {data.description && (
        <p className={`mt-2.5 text-sm leading-relaxed ${data.featured ? 'text-[#9ba1ae]' : 'text-[#555c68]'}`}>
          {data.description}
        </p>
      )}

      {Array.isArray(data.features) && data.features.length > 0 && (
        <ul className="mt-5 space-y-2 text-sm">
          {data.features.map((f, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#18d6a4]" aria-hidden="true" />
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
      )}

      {data.link?.url && (
        <div className="mt-auto pt-6">
          <Link
            href={data.link.url}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4f7cff] transition-colors hover:text-[#648dff]"
          >
            {data.link.title || 'Learn more'}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      )}
    </article>
  );
}

export function ServicesGridBlock({ data }: { data: ServicesGridData }) {
  const rawServices = Array.isArray(data.services) ? data.services : [];
  const cols = Number(data.columns) === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader eyebrow={data.eyebrow} heading={data.heading} subheading={data.subheading} />
          {data.show_cta !== false && (
            <Button href="/services" variant="ghost-light">
              All Services
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>

        {rawServices.length > 0 && (
          <div className={`mt-12 grid gap-6 ${cols}`}>
            {rawServices.map((raw, idx) => {
              // Support both hydrated ServiceSummary DTOs and raw WP_Post objects from ACF relationship fields.
              const s = raw as unknown as Record<string, unknown>;
              const id = (s.id ?? s.ID ?? idx) as number | string;
              const title = String(s.title ?? s.post_title ?? '');
              const slug = String(s.slug ?? s.post_name ?? '');
              const description = String(s.shortSummary ?? s.excerpt ?? s.post_excerpt ?? '');
              const icon = typeof s.icon === 'string' ? s.icon : undefined;
              const badge = typeof s.badge === 'string' ? s.badge : undefined;
              const features = Array.isArray(s.features)
                ? s.features
                    .slice(0, 3)
                    .map((f) => ({
                      text: typeof f === 'string' ? f : String((f as { title?: string; text?: string }).title ?? (f as { text?: string }).text ?? ''),
                    }))
                    .filter((f) => f.text)
                : [];

              return (
                <ServiceCardBlock
                  key={id}
                  data={{
                    title,
                    description,
                    icon,
                    badge,
                    link: { title: 'Explore service', url: slug ? `/services/${slug}` : '/services' },
                    features,
                  }}
                />
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
