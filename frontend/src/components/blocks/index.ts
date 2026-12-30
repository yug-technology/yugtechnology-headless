import type { ComponentType } from 'react';
import { AnnouncementBarBlock } from './AnnouncementBarBlock';
import { HeroBlock } from './HeroBlock';
import { LogoCarouselBlock } from './LogoCarouselBlock';
import { IntroductionBlock } from './IntroductionBlock';
import { ServiceCardBlock, ServicesGridBlock } from './ServicesBlocks';
import { TechnologyStackBlock } from './TechnologyStackBlock';
import { FeaturesGridBlock } from './FeaturesGridBlock';
import { StatisticsBlock } from './StatisticsBlock';
import { PortfolioGridBlock, PortfolioShowcaseBlock } from './PortfolioBlocks';
import { ProcessStepsBlock } from './ProcessStepsBlock';
import { TestimonialsBlock } from './TestimonialsBlock';
import { TeamMembersBlock } from './TeamMembersBlock';
import { FaqAccordionBlock } from './FaqAccordionBlock';
import { CtaBannerBlock } from './CtaBannerBlock';
import { ImageAndContentBlock } from './ImageAndContentBlock';
import { VideoSectionBlock } from './VideoSectionBlock';
import { PricingSectionBlock } from './PricingSectionBlock';
import { BlogGridBlock } from './BlogGridBlock';
import { ContactFormBlock } from './ContactFormBlock';
import { NewsletterBlock } from './NewsletterBlock';
import { FooterBlock } from './FooterBlock';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const BLOCK_REGISTRY: Record<string, ComponentType<{ data: any }>> = {
  'acf/yugtechs-announcement-bar': AnnouncementBarBlock,
  'acf/yugtechs-hero': HeroBlock,
  'acf/yugtechs-logo-carousel': LogoCarouselBlock,
  'acf/yugtechs-introduction': IntroductionBlock,
  'acf/yugtechs-services-grid': ServicesGridBlock,
  'acf/yugtechs-service-card': ServiceCardBlock,
  'acf/yugtechs-technology-stack': TechnologyStackBlock,
  'acf/yugtechs-features-grid': FeaturesGridBlock,
  'acf/yugtechs-statistics': StatisticsBlock,
  'acf/yugtechs-portfolio-grid': PortfolioGridBlock,
  'acf/yugtechs-portfolio-showcase': PortfolioShowcaseBlock,
  'acf/yugtechs-process-steps': ProcessStepsBlock,
  'acf/yugtechs-testimonials': TestimonialsBlock,
  'acf/yugtechs-team-members': TeamMembersBlock,
  'acf/yugtechs-faq-accordion': FaqAccordionBlock,
  'acf/yugtechs-cta-banner': CtaBannerBlock,
  'acf/yugtechs-image-and-content': ImageAndContentBlock,
  'acf/yugtechs-video-section': VideoSectionBlock,
  'acf/yugtechs-pricing-section': PricingSectionBlock,
  'acf/yugtechs-blog-grid': BlogGridBlock,
  'acf/yugtechs-contact-form': ContactFormBlock,
  'acf/yugtechs-newsletter': NewsletterBlock,
  'acf/yugtechs-footer': FooterBlock,
};
