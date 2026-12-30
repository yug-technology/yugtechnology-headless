import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/MediaImage';
import { getProjectBySlug } from '@/services/wpServer';
import { mapRankMathToMetadata } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/schema';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  return mapRankMathToMetadata(project?.seo, {
    title: project ? `${project.title} | Portfolio` : 'Project | YugTechs',
    description: project?.shortDescription || '',
    path: `/portfolio/${slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: project.title, href: `/portfolio/${project.slug}` },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(crumbs)} />

      <section className="bg-[#0a0b0e] py-20 text-[#f5f5f7] sm:py-28">
        <Container>
          <Breadcrumbs items={crumbs} theme="dark" />
          <div className="mb-4 flex flex-wrap gap-2">
            {project.categories?.map((cat) => (
              <Badge key={cat.slug} variant="dark">
                {cat.name}
              </Badge>
            ))}
          </div>
          <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[#9ba1ae]">{project.shortDescription}</p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
            {project.clientName && (
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9ba1ae]">Client</div>
                <div className="mt-1 font-medium">{project.clientName}</div>
              </div>
            )}
            {project.industry && (
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9ba1ae]">Industry</div>
                <div className="mt-1 font-medium">{project.industry}</div>
              </div>
            )}
            {project.year && (
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9ba1ae]">Year</div>
                <div className="mt-1 font-medium">{project.year}</div>
              </div>
            )}
            {project.projectUrl && (
              <div>
                <Button href={project.projectUrl} size="sm" variant="ghost-dark">
                  Live Site
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>

          {project.featuredImage?.url && (
            <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#12141a]">
              <MediaImage media={project.featuredImage} priority sizes="(max-width: 1024px) 100vw, 1200px" />
            </div>
          )}
        </Container>
      </section>

      <section className="bg-[#f6f5f1] py-20 text-[#111318]">
        <Container size="narrow">
          {project.challenge && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold">The Challenge</h2>
              <div className="wp-prose mt-3 text-[#444a55]" dangerouslySetInnerHTML={{ __html: project.challenge }} />
            </div>
          )}
          {project.solution && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold">Our Solution</h2>
              <div className="wp-prose mt-3 text-[#444a55]" dangerouslySetInnerHTML={{ __html: project.solution }} />
            </div>
          )}
          {project.results && project.results.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-3">
              {project.results.map((r, idx) => (
                <div key={idx} className="rounded-2xl border border-black/10 bg-white p-6 text-center">
                  <div className="font-display text-3xl font-semibold text-[#4f7cff]">{r.metric}</div>
                  <div className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-[#555c68]">{r.label}</div>
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
