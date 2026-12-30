import type { Metadata } from 'next';
import { env } from './env';
import type { SeoMeta } from '@/types/wordpress';

export function mapRankMathToMetadata(seo?: Partial<SeoMeta> | null, fallback?: { title: string; description: string; path?: string }): Metadata {
  const title = seo?.title || fallback?.title || 'YugTechs — Digital Engineering & Web Agency';
  const description =
    seo?.description ||
    fallback?.description ||
    'YugTechs builds custom WordPress themes, ACF Pro blocks, headless CMS platforms, Webflow, Shopify, MERN, and Next.js web applications.';
  const rawCanonical = seo?.canonical || (fallback?.path ? `${env.siteUrl}${fallback.path}` : `${env.siteUrl}/`);
  let canonical = rawCanonical;
  let isRoot = false;
  try {
    const parsed = new URL(rawCanonical);
    if (parsed.pathname === '' || parsed.pathname === '/') {
      parsed.pathname = '/';
      canonical = parsed.toString();
      isRoot = true;
    }
  } catch {
    canonical = rawCanonical;
  }
  const ogImage = seo?.openGraph?.image || undefined;

  return {
    title,
    description,
    // Root canonical with trailing slash is rendered directly in page.tsx so Next.js 15
    // resolveAbsoluteUrlWithPathname() does not strip it down to result.origin.
    ...(!isRoot ? { alternates: { canonical } } : {}),
    robots: {
      index: seo?.robots?.index ?? true,
      follow: seo?.robots?.follow ?? true,
    },
    openGraph: {
      title: seo?.openGraph?.title || title,
      description: seo?.openGraph?.description || description,
      type: seo?.openGraph?.type ?? 'website',
      url: canonical,
      siteName: 'YugTechs',
      ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: seo?.twitter?.card ?? 'summary_large_image',
      title: seo?.twitter?.title || title,
      description: seo?.twitter?.description || description,
      ...(seo?.twitter?.image || ogImage ? { images: [seo?.twitter?.image || ogImage!] } : {}),
    },
  };
}
