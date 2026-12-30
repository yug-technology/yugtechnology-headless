import { env } from '@/lib/env';
import type { PostDetail, PostsListResponse, ProjectDetail, ProjectsListResponse, ServiceDetail, ServiceSummary } from '@/types/content';
import type { GlobalSettings, PageResponse, SitemapResponse } from '@/types/wordpress';

const DEFAULT_REVALIDATE = 300;

async function wpFetch<T>(path: string, tags: string[] = []): Promise<T | null> {
  if (!env.hasWpBackend) {
    return null;
  }

  try {
    const url = `${env.wpApiUrl}/wp-json/yugtechs/v1${path}`;
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      next: {
        revalidate: DEFAULT_REVALIDATE,
        tags,
      },
    });

    if (!res.ok) {
      return null;
    }

    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export function getGlobals(): Promise<GlobalSettings | null> {
  return wpFetch<GlobalSettings>('/globals', ['yugtechs:globals']);
}

export function getPageBySlug(slug: string): Promise<PageResponse | null> {
  const safeSlug = encodeURIComponent(slug || 'home');
  return wpFetch<PageResponse>(`/page/${safeSlug}`, [`yugtechs:page:${slug}`]);
}

export async function getServices(): Promise<ServiceSummary[]> {
  const res = await wpFetch<{ items: ServiceSummary[] }>('/services', ['yugtechs:services']);
  return res?.items ?? [];
}

export function getServiceBySlug(slug: string): Promise<ServiceDetail | null> {
  return wpFetch<ServiceDetail>(`/services/${encodeURIComponent(slug)}`, [`yugtechs:service:${slug}`]);
}

export function getProjects(params?: {
  category?: string;
  technology?: string;
  search?: string;
  page?: number;
  per_page?: number;
}): Promise<ProjectsListResponse | null> {
  const sp = new URLSearchParams();
  if (params?.category) sp.set('category', params.category);
  if (params?.technology) sp.set('technology', params.technology);
  if (params?.search) sp.set('search', params.search);
  if (params?.page) sp.set('page', String(params.page));
  if (params?.per_page) sp.set('per_page', String(params.per_page));
  const qs = sp.toString() ? `?${sp.toString()}` : '';
  return wpFetch<ProjectsListResponse>(`/projects${qs}`, ['yugtechs:projects']);
}

export function getProjectBySlug(slug: string): Promise<ProjectDetail | null> {
  return wpFetch<ProjectDetail>(`/projects/${encodeURIComponent(slug)}`, [`yugtechs:project:${slug}`]);
}

export function getPosts(params?: {
  category?: string;
  search?: string;
  featured?: boolean;
  page?: number;
  per_page?: number;
}): Promise<PostsListResponse | null> {
  const sp = new URLSearchParams();
  if (params?.category) sp.set('category', params.category);
  if (params?.search) sp.set('search', params.search);
  if (params?.featured) sp.set('featured', 'true');
  if (params?.page) sp.set('page', String(params.page));
  if (params?.per_page) sp.set('per_page', String(params.per_page));
  const qs = sp.toString() ? `?${sp.toString()}` : '';
  return wpFetch<PostsListResponse>(`/posts${qs}`, ['yugtechs:posts']);
}

export function getPostBySlug(slug: string): Promise<PostDetail | null> {
  return wpFetch<PostDetail>(`/posts/${encodeURIComponent(slug)}`, [`yugtechs:post:${slug}`]);
}

export function getSitemapData(): Promise<SitemapResponse | null> {
  return wpFetch<SitemapResponse>('/sitemap', ['yugtechs:sitemap']);
}
