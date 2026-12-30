export interface MediaObject {
  id: number;
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface LinkObject {
  title: string;
  url: string;
  target?: string;
}

export interface TermObject {
  id?: number;
  slug: string;
  name: string;
  count?: number;
}

export interface SeoMeta {
  title: string;
  description: string;
  canonical: string;
  robots: {
    index: boolean;
    follow: boolean;
  };
  openGraph: {
    title: string;
    description: string;
    image?: string;
    type?: 'website' | 'article';
  };
  twitter: {
    card: 'summary_large_image' | 'summary';
    title: string;
    description: string;
    image?: string;
  };
}

export interface MenuItem {
  id: number;
  label: string;
  url: string;
  parentId: number;
  children: MenuItem[];
}

export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
}

export interface FooterColumn {
  heading: string;
  links: Array<{ link: LinkObject }>;
}

export interface GlobalSettings {
  siteName: string;
  tagline: string;
  logoLight: MediaObject | null;
  logoDark: MediaObject | null;
  announcement: {
    enabled: boolean;
    message: string;
    link: LinkObject | null;
  };
  headerCta: LinkObject | null;
  primaryMenu: MenuItem[];
  footerMenu: MenuItem[];
  legalMenu: MenuItem[];
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  socialLinks: SocialLink[];
  footerDescription: string;
  footerCopyright: string;
  footerColumns: FooterColumn[];
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface WpBlockAttrs {
  anchor?: string;
  className?: string;
  align?: string;
}

export interface WpBlock<TData = Record<string, unknown>> {
  id: string;
  blockName: string;
  attrs: WpBlockAttrs;
  data: TData;
  innerHTML?: string;
}

export interface PageResponse {
  id: number;
  slug: string;
  title: string;
  modified: string;
  breadcrumbs: BreadcrumbItem[];
  seo: SeoMeta;
  blocks: WpBlock[];
}

export interface SitemapResponse {
  page: Array<{ slug: string; modified: string }>;
  service: Array<{ slug: string; modified: string }>;
  project: Array<{ slug: string; modified: string }>;
  post: Array<{ slug: string; modified: string }>;
}
