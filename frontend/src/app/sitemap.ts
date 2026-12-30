import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';
import { getSitemapData } from '@/services/wpServer';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/services',
    '/portfolio',
    '/blog',
    '/contact',
  ].map((path) => ({
    url: `${env.siteUrl}${path}`,
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : 0.8,
  }));

  const data = await getSitemapData();
  if (!data) return staticRoutes;

  const dynamicEntries: MetadataRoute.Sitemap = [
    ...(data.page ?? []).map((p) => ({
      url: `${env.siteUrl}${p.slug === 'home' ? '' : `/${p.slug}`}`,
      lastModified: p.modified,
      priority: p.slug === 'home' ? 1 : 0.7,
    })),
    ...(data.service ?? []).map((s) => ({
      url: `${env.siteUrl}/services/${s.slug}`,
      lastModified: s.modified,
      priority: 0.85,
    })),
    ...(data.project ?? []).map((p) => ({
      url: `${env.siteUrl}/portfolio/${p.slug}`,
      lastModified: p.modified,
      priority: 0.8,
    })),
    ...(data.post ?? []).map((p) => ({
      url: `${env.siteUrl}/blog/${p.slug}`,
      lastModified: p.modified,
      priority: 0.75,
    })),
  ];

  return [...staticRoutes, ...dynamicEntries];
}
