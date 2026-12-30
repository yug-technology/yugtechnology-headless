import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LoadingSkeleton } from '@/components/ui/StateViews';
import { PortfolioExplorer } from '@/features/portfolio/PortfolioExplorer';
import { getPageBySlug, getProjects } from '@/services/wpServer';
import { mapRankMathToMetadata } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/schema';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('portfolio');
  return mapRankMathToMetadata(page?.seo, {
    title: 'Portfolio | YugTechs',
    description: 'Case studies across WordPress, Headless CMS, Webflow, Shopify, MERN, and Next.js.',
    path: '/portfolio',
  });
}

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; technology?: string; search?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const initialData = await getProjects({
    category: sp.category,
    technology: sp.technology,
    search: sp.search,
    page: sp.page ? Number(sp.page) : 1,
  });

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Portfolio', href: '/portfolio' },
  ];

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <JsonLd data={buildBreadcrumbSchema(crumbs)} />
      <Container>
        <Breadcrumbs items={crumbs} theme="light" />
        <SectionHeader
          eyebrow="Selected Work"
          heading="Portfolio"
          subheading="Filterable case studies loaded directly from the WordPress Project CPT."
          className="mb-10"
        />

        <Suspense fallback={<LoadingSkeleton label="Loading portfolio…" />}>
          <PortfolioExplorer initialData={initialData} />
        </Suspense>
      </Container>
    </section>
  );
}
