import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MediaImage } from '@/components/ui/MediaImage';
import type { PortfolioGridData, PortfolioShowcaseData } from '@/types/blocks';

function normalizeProject(raw: unknown) {
  const p = raw as Record<string, unknown>;
  return {
    id: (p.id ?? p.ID ?? '') as number | string,
    slug: String(p.slug ?? p.post_name ?? ''),
    title: String(p.title ?? p.post_title ?? ''),
    shortDescription: String(p.shortDescription ?? p.post_excerpt ?? ''),
    featuredImage: (p.featuredImage ?? null) as { id: number; url: string; alt: string; width: number; height: number } | null,
    categories: Array.isArray(p.categories) ? (p.categories as Array<{ slug: string; name: string }>) : [],
  };
}

export function PortfolioGridBlock({ data }: { data: PortfolioGridData }) {
  const projects = (Array.isArray(data.projects) ? data.projects : []).map(normalizeProject);

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader eyebrow={data.eyebrow} heading={data.heading} subheading={data.subheading} />
          {data.show_view_all !== false && (
            <Button href="/portfolio" variant="ghost-light">
              View All Projects
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.slug}`}
              className="group block overflow-hidden rounded-2xl border border-black/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(17,19,24,0.08)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#12141a]">
                {project.featuredImage?.url && (
                  <MediaImage
                    media={project.featuredImage}
                    fill
                    className="transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
              </div>
              <div className="p-6 sm:p-7">
                <div className="mb-3 flex flex-wrap gap-2">
                  {project.categories?.slice(0, 2).map((cat) => (
                    <Badge key={cat.slug} variant="light">
                      {cat.name}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#4f7cff] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                {project.shortDescription && (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#555c68]">
                    {project.shortDescription}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function PortfolioShowcaseBlock({ data }: { data: PortfolioShowcaseData }) {
  const projects = (Array.isArray(data.projects) ? data.projects : []).map(normalizeProject);

  return (
    <section className="bg-[#0a0b0e] py-20 text-[#f5f5f7] sm:py-28">
      <Container>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} theme="dark" className="mb-12" />

        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.slug}`}
              className="group w-[85vw] max-w-xl shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#12141a]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#171a22]">
                {project.featuredImage?.url && (
                  <MediaImage
                    media={project.featuredImage}
                    fill
                    className="transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 85vw, 576px"
                  />
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  <ArrowUpRight className="h-5 w-5 text-[#4f7cff]" />
                </div>
                <p className="mt-2 text-sm text-[#9ba1ae]">{project.shortDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
