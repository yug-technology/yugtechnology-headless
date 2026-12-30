import type { Metadata } from 'next';
import { BlockRenderer } from '@/components/blocks/BlockRenderer';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { EmptyState } from '@/components/ui/StateViews';
import { getPageBySlug } from '@/services/wpServer';
import { mapRankMathToMetadata } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/schema';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('about');
  return mapRankMathToMetadata(page?.seo, {
    title: 'About Us | YugTechs',
    description: 'Our story, mission, engineering philosophy, and the team behind YugTechs.',
    path: '/about',
  });
}

export default async function AboutPage() {
  const page = await getPageBySlug('about');
  const crumbs = page?.breadcrumbs ?? [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(crumbs)} />
      {page && page.blocks.length > 0 ? (
        <BlockRenderer blocks={page.blocks} />
      ) : (
        <section className="bg-[#0a0b0e] py-24 text-[#f5f5f7]">
          <Container>
            <Breadcrumbs items={crumbs} theme="dark" />
            <EmptyState
              theme="dark"
              title="About page content is managed in WordPress"
              description="Create a WordPress page with slug 'about' and compose it using YugTechs ACF blocks (Introduction, Team Members, Statistics, CTA)."
              actionLabel="Contact YugTechs"
              actionHref="/contact"
            />
          </Container>
        </section>
      )}
    </>
  );
}
