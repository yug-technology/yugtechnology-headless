import type { Metadata } from 'next';
import { BlockRenderer } from '@/components/blocks/BlockRenderer';
import { Container } from '@/components/ui/Container';
import { EmptyState } from '@/components/ui/StateViews';
import { getPageBySlug } from '@/services/wpServer';
import { mapRankMathToMetadata } from '@/lib/seo';
import { env } from '@/lib/env';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('home');
  return mapRankMathToMetadata(page?.seo, {
    title: 'YugTechs — Headless WordPress & Next.js Digital Agency',
    description:
      'Custom WordPress themes, ACF Pro & Gutenberg blocks, Headless CMS, Webflow, Shopify, MERN stack, and Next.js engineering.',
    path: '/',
  });
}

export default async function HomePage() {
  const page = await getPageBySlug('home');

  const canonicalHref = `${env.siteUrl}/`;

  if (!page || page.blocks.length === 0) {
    return (
      <>
        <link rel="canonical" href={canonicalHref} />
        <section className="bg-[#0a0b0e] py-28 text-[#f5f5f7]">
          <Container>
            <EmptyState
              theme="dark"
              title="Connect WordPress CMS to render the Home page"
              description="Set NEXT_PUBLIC_WP_API_URL in frontend/.env.local and publish your Home page with YugTechs ACF Pro blocks in WordPress."
              actionLabel="Explore Services"
              actionHref="/services"
            />
          </Container>
        </section>
      </>
    );
  }

  return (
    <>
      <link rel="canonical" href={canonicalHref} />
      <BlockRenderer blocks={page.blocks} />
    </>
  );
}
