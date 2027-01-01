import type { FaqItem, PostSummary, ProjectSummary, ServiceSummary, TeamMemberItem, TestimonialItem } from './content';
import type { FooterColumn, LinkObject, MediaObject, SocialLink, WpBlock } from './wordpress';

export interface AnnouncementBarData {
  enabled?: boolean;
  message?: string;
  link?: LinkObject;
  dismissible?: boolean;
  style_variant?: 'dark' | 'accent' | 'mint';
}

export interface HeroData {
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  primary_cta?: LinkObject;
  secondary_cta?: LinkObject;
  metrics?: Array<{ value: string; label: string }>;
  image?: MediaObject | null;
  video_url?: string;
}

export interface LogoCarouselData {
  heading?: string;
  logos?: Array<{ name: string; logo?: MediaObject | null; url?: string }>;
  marquee_speed?: number;
}

export interface IntroductionData {
  eyebrow?: string;
  heading?: string;
  body?: string;
  highlights?: Array<{ label: string; value: string }>;
  cta?: LinkObject;
  media?: MediaObject | null;
  video?: MediaObject | string | null;
}

export interface ServicesGridData {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  services?: ServiceSummary[];
  columns?: 2 | 3;
  show_cta?: boolean;
}

export interface ServiceCardData {
  title?: string;
  description?: string;
  icon?: string;
  badge?: string;
  features?: Array<{ text: string }>;
  link?: LinkObject;
  featured?: boolean;
}

export interface TechnologyStackData {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  groups?: Array<{
    label: string;
    items: Array<{ name: string; description?: string; category?: string }>;
  }>;
}

export interface FeaturesGridData {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  layout?: 'bento' | 'grid';
  features?: Array<{ icon?: string; title: string; description: string; metric?: string }>;
}

export interface StatisticsData {
  eyebrow?: string;
  heading?: string;
  stats?: Array<{ value: number | string; prefix?: string; suffix?: string; label: string; description?: string }>;
  variant?: 'dark' | 'light';
}

export interface PortfolioGridData {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  projects?: ProjectSummary[];
  show_view_all?: boolean;
}

export interface PortfolioShowcaseData {
  eyebrow?: string;
  heading?: string;
  projects?: ProjectSummary[];
}

export interface ProcessStepsData {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  steps?: Array<{ number?: string; title: string; description: string; duration?: string; deliverables?: string[] }>;
}

export interface TestimonialsData {
  eyebrow?: string;
  heading?: string;
  testimonials?: TestimonialItem[];
  layout?: 'carousel' | 'grid';
}

export interface TeamMembersData {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  members?: TeamMemberItem[];
}

export interface FaqAccordionData {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  faqs?: FaqItem[];
  enable_schema?: boolean;
}

export interface CtaBannerData {
  eyebrow?: string;
  heading?: string;
  body?: string;
  primary_cta?: LinkObject;
  secondary_cta?: LinkObject;
  variant?: 'dark' | 'accent';
}

export interface ImageAndContentData {
  eyebrow?: string;
  heading?: string;
  content?: string;
  image?: MediaObject | null;
  image_position?: 'left' | 'right';
  checklist?: Array<{ item: string } | string>;
  cta?: LinkObject;
  parallax?: boolean;
}

export interface VideoSectionData {
  eyebrow?: string;
  heading?: string;
  poster_image?: MediaObject | null;
  video_url?: string;
  video_type?: 'mp4' | 'youtube' | 'vimeo';
  caption?: string;
}

export interface PricingSectionData {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  billing_toggle?: boolean;
  tiers?: Array<{
    name: string;
    price: string;
    yearly_price?: string;
    description: string;
    features: string[];
    cta?: LinkObject;
    highlighted?: boolean;
  }>;
}

export interface BlogGridData {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  posts?: PostSummary[];
  show_view_all?: boolean;
}

export interface ContactFormBlockData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  service_options?: string[];
  budget_options?: string[];
  submit_label?: string;
  success_message?: string;
}

export interface NewsletterBlockData {
  heading?: string;
  description?: string;
  placeholder?: string;
  button_label?: string;
  privacy_note?: string;
}

export interface FooterBlockData {
  description?: string;
  copyright?: string;
  columns?: FooterColumn[];
  social_links?: SocialLink[];
}

export type SupportedBlockName =
  | 'acf/yugtechs-announcement-bar'
  | 'acf/yugtechs-hero'
  | 'acf/yugtechs-logo-carousel'
  | 'acf/yugtechs-introduction'
  | 'acf/yugtechs-services-grid'
  | 'acf/yugtechs-service-card'
  | 'acf/yugtechs-technology-stack'
  | 'acf/yugtechs-features-grid'
  | 'acf/yugtechs-statistics'
  | 'acf/yugtechs-portfolio-grid'
  | 'acf/yugtechs-portfolio-showcase'
  | 'acf/yugtechs-process-steps'
  | 'acf/yugtechs-testimonials'
  | 'acf/yugtechs-team-members'
  | 'acf/yugtechs-faq-accordion'
  | 'acf/yugtechs-cta-banner'
  | 'acf/yugtechs-image-and-content'
  | 'acf/yugtechs-video-section'
  | 'acf/yugtechs-pricing-section'
  | 'acf/yugtechs-blog-grid'
  | 'acf/yugtechs-contact-form'
  | 'acf/yugtechs-newsletter'
  | 'acf/yugtechs-footer';

export type AnyYugTechsBlock = WpBlock<Record<string, unknown>>;
