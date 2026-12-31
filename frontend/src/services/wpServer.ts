import { env } from '@/lib/env';
import {
  SEED_GLOBALS,
  SEED_PAGES,
  SEED_POSTS,
  SEED_PROJECTS,
  SEED_SERVICES,
  getSeedPostsResponse,
  getSeedProjectsResponse,
  getSeedServicesSummary,
} from '@/lib/seedData';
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

export async function getGlobals(): Promise<GlobalSettings | null> {
  const data = await wpFetch<GlobalSettings>('/globals', ['yugtechs:globals']);
  if (data && (data.primaryMenu?.length || data.footerColumns?.length || data.announcement?.message)) {
    return data;
  }
  return env.useSeedContent ? SEED_GLOBALS : data;
}

export async function getPageBySlug(slug: string): Promise<PageResponse | null> {
  const safeSlug = encodeURIComponent(slug || 'home');
  const data = await wpFetch<PageResponse>(`/page/${safeSlug}`, [`yugtechs:page:${slug}`]);
  if (data && data.blocks?.length > 0) {
    return data;
  }
  return env.useSeedContent ? (SEED_PAGES[slug] ?? data) : data;
}

export async function getServices(): Promise<ServiceSummary[]> {
  const res = await wpFetch<{ items: ServiceSummary[] }>('/services', ['yugtechs:services']);
  if (res?.items?.length) {
    return res.items;
  }
  return env.useSeedContent ? getSeedServicesSummary() : [];
}

export async function getServiceBySlug(slug: string): Promise<ServiceDetail | null> {
  const data = await wpFetch<ServiceDetail>(`/services/${encodeURIComponent(slug)}`, [`yugtechs:service:${slug}`]);
  if (data) return data;
  return env.useSeedContent ? (SEED_SERVICES.find((s) => s.slug === slug) ?? null) : null;
}

export async function getProjects(params?: {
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
  const data = await wpFetch<ProjectsListResponse>(`/projects${qs}`, ['yugtechs:projects']);
  if (data?.items?.length) return data;
  return env.useSeedContent ? getSeedProjectsResponse(params) : data;
}

export async function getProjectBySlug(slug: string): Promise<ProjectDetail | null> {
  const data = await wpFetch<ProjectDetail>(`/projects/${encodeURIComponent(slug)}`, [`yugtechs:project:${slug}`]);
  if (data) return data;
  return env.useSeedContent ? (SEED_PROJECTS.find((p) => p.slug === slug) ?? null) : null;
}

export async function getPosts(params?: {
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
  const data = await wpFetch<PostsListResponse>(`/posts${qs}`, ['yugtechs:posts']);
  if (data?.items?.length) return data;
  return env.useSeedContent ? getSeedPostsResponse(params) : data;
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  const data = await wpFetch<PostDetail>(`/posts/${encodeURIComponent(slug)}`, [`yugtechs:post:${slug}`]);
  if (data) return data;
  return env.useSeedContent ? (SEED_POSTS.find((p) => p.slug === slug) ?? null) : null;
}

export function getSitemapData(): Promise<SitemapResponse | null> {
  return wpFetch<SitemapResponse>('/sitemap', ['yugtechs:sitemap']);
}
