import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlockRenderer } from '@/components/blocks/BlockRenderer';
import { JsonLd } from '@/components/seo/JsonLd';
import { getPageBySlug } from '@/services/wpServer';
import { mapRankMathToMetadata } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/schema';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  return mapRankMathToMetadata(page?.seo, {
    title: page ? `${page.title} | YugTechs` : 'YugTechs',
    description: '',
    path: `/${slug}`,
  });
}

export default async function DynamicWpPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(page.breadcrumbs)} />
      <BlockRenderer blocks={page.blocks} />
    </>
  );
}
