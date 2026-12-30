import type { MediaObject, SeoMeta, TermObject, WpBlock } from './wordpress';

export interface ServiceSummary {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  shortSummary: string;
  icon: string;
  badge?: string;
  featuredImage: MediaObject | null;
  categories: TermObject[];
  technologies: TermObject[];
  features: Array<{ title: string; description: string }>;
}

export interface ServiceDetail extends ServiceSummary {
  content: string;
  blocks: WpBlock[];
  relatedProjects: ProjectSummary[];
  seo: SeoMeta;
}

export interface ProjectSummary {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  clientName: string;
  industry: string;
  year: string;
  featured: boolean;
  projectUrl: string;
  featuredImage: MediaObject | null;
  categories: TermObject[];
  technologies: TermObject[];
}

export interface ProjectDetail extends ProjectSummary {
  content: string;
  challenge: string;
  solution: string;
  results: Array<{ metric: string; label: string }>;
  gallery: MediaObject[];
  relatedProjects: ProjectSummary[];
  seo: SeoMeta;
}

export interface ProjectsListResponse {
  items: ProjectSummary[];
  total: number;
  totalPages: number;
  page: number;
  facets: {
    categories: TermObject[];
    technologies: TermObject[];
  };
}

export interface PostSummary {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: number;
  featured: boolean;
  author: {
    name: string;
    avatar: string;
  };
  featuredImage: MediaObject | null;
  categories: TermObject[];
}

export interface PostDetail extends PostSummary {
  content: string;
  relatedPosts: PostSummary[];
  seo: SeoMeta;
}

export interface PostsListResponse {
  items: PostSummary[];
  total: number;
  totalPages: number;
  page: number;
  categories: TermObject[];
}

export interface TeamMemberItem {
  id?: number;
  name: string;
  role: string;
  bio?: string;
  photo?: MediaObject | null;
  linkedin_url?: string;
  github_url?: string;
}

export interface TestimonialItem {
  id?: number;
  quote: string;
  author: string;
  role?: string;
  company?: string;
  rating?: number;
  avatar?: MediaObject | null;
}

export interface FaqItem {
  question: string;
  answer: string;
}
