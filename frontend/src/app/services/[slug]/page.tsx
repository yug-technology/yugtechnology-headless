import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BlockRenderer } from '@/components/blocks/BlockRenderer';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { getServiceBySlug } from '@/services/wpServer';
import { mapRankMathToMetadata } from '@/lib/seo';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/schema';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  return mapRankMathToMetadata(service?.seo, {
    title: service ? `${service.title} | YugTechs` : 'Service | YugTechs',
    description: service?.shortSummary || service?.excerpt || '',
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: service.title, href: `/services/${service.slug}` },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(crumbs)} />
      <JsonLd data={buildServiceSchema(service)} />

      <section className="bg-[#0a0b0e] py-20 text-[#f5f5f7] sm:py-28">
        <Container>
          <Breadcrumbs items={crumbs} theme="dark" />
          {service.badge && (
            <Badge variant="dark" className="mb-4">
              {service.badge}
            </Badge>
          )}
          <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[#9ba1ae]">
            {service.shortSummary || service.excerpt}
          </p>
          <div className="mt-8">
            <Button href="/contact" size="lg">
              Discuss This Service
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>

      {service.features && service.features.length > 0 && (
        <section className="bg-[#f6f5f1] py-20 text-[#111318]">
          <Container>
            <h2 className="mb-10 text-3xl font-semibold tracking-tight">Key Features & Benefits</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {service.features.map((feat, idx) => (
                <div key={idx} className="rounded-2xl border border-black/10 bg-white p-6">
                  <CheckCircle2 className="mb-3 h-5 w-5 text-[#4f7cff]" aria-hidden="true" />
                  <h3 className="text-lg font-semibold">{feat.title}</h3>
                  <p className="mt-1.5 text-sm text-[#555c68]">{feat.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {service.blocks?.length > 0 && <BlockRenderer blocks={service.blocks} />}

      {service.relatedProjects && service.relatedProjects.length > 0 && (
        <section className="bg-[#0a0b0e] py-20 text-[#f5f5f7]">
          <Container>
            <h2 className="mb-8 text-3xl font-semibold">Related Projects</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {service.relatedProjects.map((proj) => (
                <Link
                  key={proj.id}
                  href={`/portfolio/${proj.slug}`}
                  className="rounded-2xl border border-white/10 bg-[#12141a] p-6 transition-colors hover:border-[#4f7cff]/40"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold">{proj.title}</h3>
                    <ArrowUpRight className="h-5 w-5 text-[#4f7cff]" />
                  </div>
                  <p className="mt-2 text-sm text-[#9ba1ae]">{proj.shortDescription}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
