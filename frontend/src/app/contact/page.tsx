import type { Metadata } from 'next';
import { BlockRenderer } from '@/components/blocks/BlockRenderer';
import { ContactFormBlock } from '@/components/blocks/ContactFormBlock';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { getPageBySlug } from '@/services/wpServer';
import { mapRankMathToMetadata } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/schema';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('contact');
  return mapRankMathToMetadata(page?.seo, {
    title: 'Contact Us | YugTechs',
    description: 'Start your WordPress, Headless CMS, Webflow, Shopify, MERN, or Next.js project with YugTechs.',
    path: '/contact',
  });
}

export default async function ContactPage() {
  const page = await getPageBySlug('contact');
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(crumbs)} />
      {page && page.blocks.length > 0 ? (
        <BlockRenderer blocks={page.blocks} />
      ) : (
        <div className="bg-[#f6f5f1]">
          <Container className="pt-12">
            <Breadcrumbs items={crumbs} theme="light" />
          </Container>
          <ContactFormBlock
            data={{
              eyebrow: 'Start a Project',
              heading: 'Tell us about what you are building.',
              description: 'Submissions are securely validated and delivered via the WordPress REST API.',
            }}
          />
        </div>
      )}
    </>
  );
}
