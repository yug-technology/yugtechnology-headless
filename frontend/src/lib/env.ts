export const env = {
  wpApiUrl: (process.env.NEXT_PUBLIC_WP_API_URL ?? '').replace(/\/+$/, ''),
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/+$/, ''),
  revalidateSecret: process.env.REVALIDATE_SECRET ?? '',
  hasWpBackend: Boolean(process.env.NEXT_PUBLIC_WP_API_URL && process.env.NEXT_PUBLIC_WP_API_URL.trim().length > 0),
  // Local-only seed fallback when WP content hasn't been entered yet.
  // Production never serves seed data unless NEXT_PUBLIC_USE_SEED=true is explicitly set.
  useSeedContent: process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_USE_SEED === 'true',
};
