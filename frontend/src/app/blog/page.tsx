import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { BlogExplorer } from '@/features/blog/BlogExplorer';
import { getPageBySlug, getPosts } from '@/services/wpServer';
import { mapRankMathToMetadata } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/schema';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('blog');
  return mapRankMathToMetadata(page?.seo, {
    title: 'Blog & Insights | YugTechs',
    description: 'Engineering notes on WordPress, ACF blocks, Headless CMS, Next.js, Shopify, and Webflow.',
    path: '/blog',
  });
}

export default async function BlogPage() {
  const initialData = await getPosts();
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
  ];

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <JsonLd data={buildBreadcrumbSchema(crumbs)} />
      <Container>
        <Breadcrumbs items={crumbs} theme="light" />
        <SectionHeader
          eyebrow="Insights"
          heading="Blog & Engineering Notes"
          subheading="Searchable articles sourced directly from WordPress."
          className="mb-10"
        />
        <BlogExplorer initialData={initialData} />
      </Container>
    </section>
  );
}
