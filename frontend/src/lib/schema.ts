import { env } from './env';
import type { FaqItem, PostDetail, ServiceDetail } from '@/types/content';
import type { BreadcrumbItem } from '@/types/wordpress';

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'YugTechs',
    url: env.siteUrl,
    description:
      'Digital agency specializing in WordPress custom themes, ACF Pro & Gutenberg blocks, Headless CMS, Webflow, Shopify, MERN stack, and Next.js applications.',
  };
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'YugTechs',
    url: env.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${env.siteUrl}/blog?search={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: item.href.startsWith('http') ? item.href : `${env.siteUrl}${item.href}`,
    })),
  };
}

export function buildServiceSchema(service: ServiceDetail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.shortSummary || service.excerpt,
    provider: {
      '@type': 'Organization',
      name: 'YugTechs',
      url: env.siteUrl,
    },
    url: `${env.siteUrl}/services/${service.slug}`,
  };
}

export function buildArticleSchema(post: PostDetail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: 'YugTechs',
      url: env.siteUrl,
    },
    mainEntityOfPage: `${env.siteUrl}/blog/${post.slug}`,
    ...(post.featuredImage?.url ? { image: post.featuredImage.url } : {}),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer.replace(/<[^>]+>/g, ''),
      },
    })),
  };
}
