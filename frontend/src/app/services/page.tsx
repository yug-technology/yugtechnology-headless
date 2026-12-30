import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceCardBlock } from '@/components/blocks/ServicesBlocks';
import { EmptyState } from '@/components/ui/StateViews';
import { getPageBySlug, getServices } from '@/services/wpServer';
import { mapRankMathToMetadata } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/schema';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('services');
  return mapRankMathToMetadata(page?.seo, {
    title: 'Services | YugTechs',
    description:
      'WordPress, ACF & Gutenberg, Headless CMS, Elementor Pro, Webflow, Shopify, MERN Stack, Next.js, and custom web app development.',
    path: '/services',
  });
}

export default async function ServicesPage() {
  const services = await getServices();
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
  ];

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <JsonLd data={buildBreadcrumbSchema(crumbs)} />
      <Container>
        <Breadcrumbs items={crumbs} theme="light" />
        <SectionHeader
          eyebrow="Capabilities"
          heading="Services"
          subheading="All services are dynamically managed via the WordPress Service CPT."
          className="mb-12"
        />

        {services.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCardBlock
                key={service.id}
                data={{
                  title: service.title,
                  description: service.shortSummary || service.excerpt,
                  icon: service.icon,
                  badge: service.badge,
                  features: service.features?.slice(0, 3).map((f) => ({ text: f.title })),
                  link: { title: 'View service', url: `/services/${service.slug}` },
                }}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No services published yet"
            description="Publish entries under the Service CPT in WordPress to display them here automatically."
            actionLabel="Contact Us"
            actionHref="/contact"
          />
        )}
      </Container>
    </section>
  );
}
