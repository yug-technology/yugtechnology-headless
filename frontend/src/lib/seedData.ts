import type {
  PostDetail,
  PostsListResponse,
  ProjectDetail,
  ProjectsListResponse,
  ServiceDetail,
  ServiceSummary,
} from '@/types/content';
import type { GlobalSettings, PageResponse, WpBlock } from '@/types/wordpress';

const nowIso = '2026-12-30T10:00:00Z';

export const SEED_GLOBALS: GlobalSettings = {
  siteName: 'YugTechs',
  tagline: 'Custom WordPress, Headless CMS & Modern Web Engineering',
  logoLight: null,
  logoDark: null,
  announcement: {
    enabled: true,
    message: 'Now booking Q1 builds — Headless WordPress, ACF Pro blocks, Shopify & Next.js.',
    link: { title: 'Book a discovery call', url: '/contact' },
  },
  headerCta: { title: 'Start a Project', url: '/contact' },
  primaryMenu: [
    { id: 1, label: 'About', url: '/about', parentId: 0, children: [] },
    { id: 2, label: 'Services', url: '/services', parentId: 0, children: [] },
    { id: 3, label: 'Portfolio', url: '/portfolio', parentId: 0, children: [] },
    { id: 4, label: 'Blog', url: '/blog', parentId: 0, children: [] },
    { id: 5, label: 'Contact', url: '/contact', parentId: 0, children: [] },
  ],
  footerMenu: [],
  legalMenu: [],
  contact: {
    email: 'hello@yugtechs.com',
    phone: '+977 980-000-0000',
    address: 'Kathmandu, Nepal · Working with teams worldwide',
  },
  socialLinks: [
    { platform: 'github', url: 'https://github.com/yugtechs', label: 'GitHub' },
    { platform: 'linkedin', url: 'https://linkedin.com/company/yugtechs', label: 'LinkedIn' },
    { platform: 'x', url: 'https://x.com/yugtechs', label: 'X / Twitter' },
  ],
  footerDescription:
    'YugTechs designs and engineers fast, maintainable websites and web applications using WordPress, ACF Pro, Headless CMS, Webflow, Shopify, MERN, and Next.js.',
  footerCopyright: '© 2026 YugTechs. All rights reserved.',
  footerColumns: [
    {
      heading: 'Services',
      links: [
        { link: { title: 'WordPress Development', url: '/services/wordpress-development' } },
        { link: { title: 'Headless WordPress', url: '/services/headless-wordpress-development' } },
        { link: { title: 'ACF & Gutenberg Blocks', url: '/services/acf-gutenberg-development' } },
        { link: { title: 'Shopify Development', url: '/services/shopify-development' } },
        { link: { title: 'Next.js Development', url: '/services/nextjs-development' } },
      ],
    },
    {
      heading: 'Company',
      links: [
        { link: { title: 'About Us', url: '/about' } },
        { link: { title: 'Portfolio', url: '/portfolio' } },
        { link: { title: 'Blog & Insights', url: '/blog' } },
        { link: { title: 'Contact', url: '/contact' } },
      ],
    },
    {
      heading: 'Specialties',
      links: [
        { link: { title: 'Custom WP Themes', url: '/services/custom-wordpress-theme-development' } },
        { link: { title: 'Elementor Pro', url: '/services/elementor-pro-development' } },
        { link: { title: 'Webflow Development', url: '/services/webflow-development' } },
        { link: { title: 'MERN Stack Apps', url: '/services/mern-stack-development' } },
      ],
    },
  ],
};

function makeSeo(title: string, description: string, path: string, type: 'website' | 'article' = 'website') {
  const canonical = path === '/' ? 'http://localhost:3000/' : `http://localhost:3000${path}`;
  return {
    title,
    description,
    canonical,
    robots: { index: true, follow: true },
    openGraph: { title, description, type },
    twitter: { card: 'summary_large_image' as const, title, description },
  };
}

export const SEED_PROJECTS: ProjectDetail[] = [
  {
    id: 201,
    slug: 'koshi-fintech-platform',
    title: 'Koshi Pay — Headless Marketing & Docs Hub',
    shortDescription:
      'Decoupled WordPress + Next.js marketing platform cutting LCP from 4.1s to 1.1s while giving marketing teams 18 reusable ACF blocks.',
    clientName: 'Koshi Pay',
    industry: 'FinTech',
    year: '2026',
    featured: true,
    projectUrl: 'https://yugtechs.com/portfolio/koshi-fintech-platform',
    featuredImage: null,
    categories: [{ slug: 'headless-wordpress', name: 'Headless WordPress' }],
    technologies: [
      { slug: 'nextjs', name: 'Next.js' },
      { slug: 'wordpress', name: 'WordPress' },
      { slug: 'acf-pro', name: 'ACF Pro' },
    ],
    content: '<p>Koshi Pay needed a fast, SEO-ready web platform that their marketing team could edit daily without waiting on engineering releases.</p>',
    challenge:
      '<p>Their legacy monolithic theme relied on heavy page-builder scripts, slowing mobile loads past 4 seconds and creating fragile layout regressions whenever campaigns launched.</p>',
    solution:
      '<p>We architected a custom headless WordPress CMS with 18 strongly typed ACF Pro blocks, custom REST endpoints, Rank Math metadata extraction, and a Next.js App Router frontend with on-demand ISR revalidation.</p>',
    results: [
      { metric: '1.1s', label: 'Mobile LCP' },
      { metric: '98', label: 'Lighthouse Perf' },
      { metric: '3.4×', label: 'Faster Campaign Launches' },
    ],
    gallery: [],
    relatedProjects: [],
    seo: makeSeo(
      'Koshi Pay Case Study — Headless WordPress & Next.js | YugTechs',
      'How YugTechs rebuilt Koshi Pay with headless WordPress, ACF Pro blocks, and Next.js to hit 1.1s LCP.',
      '/portfolio/koshi-fintech-platform',
    ),
  },
  {
    id: 202,
    slug: 'himalayan-roasters-shopify',
    title: 'Everest Roasters — Custom Shopify Storefront',
    shortDescription:
      'Subscription-first specialty coffee storefront built on Shopify Online Store 2.0 with custom roast quiz and checkout upsells.',
    clientName: 'Everest Roasters',
    industry: 'E-commerce / F&B',
    year: '2026',
    featured: true,
    projectUrl: 'https://yugtechs.com/portfolio/himalayan-roasters-shopify',
    featuredImage: null,
    categories: [{ slug: 'shopify', name: 'Shopify' }],
    technologies: [
      { slug: 'shopify', name: 'Shopify' },
      { slug: 'react', name: 'React.js' },
      { slug: 'tailwind', name: 'Tailwind CSS' },
    ],
    content: '<p>Custom Shopify storefront engineered for recurring coffee subscriptions and faster mobile checkout.</p>',
    challenge:
      '<p>High mobile bounce rates on product pages and a confusing subscription cadence selector were depressing recurring revenue.</p>',
    solution:
      '<p>We built a lightweight custom Shopify theme with an interactive 3-step roast selector, transparent subscription controls, and bundled cart drawer upsells.</p>',
    results: [
      { metric: '+42%', label: 'Subscription Conversion' },
      { metric: '+28%', label: 'Average Order Value' },
      { metric: '0.9s', label: 'Cart Interaction Time' },
    ],
    gallery: [],
    relatedProjects: [],
    seo: makeSeo(
      'Everest Roasters — Custom Shopify Storefront | YugTechs',
      'Subscription-first Shopify Online Store 2.0 build increasing recurring conversion by 42%.',
      '/portfolio/himalayan-roasters-shopify',
    ),
  },
  {
    id: 203,
    slug: 'veritas-legal-wordpress',
    title: 'Veritas Partners — Custom ACF & Gutenberg Site',
    shortDescription:
      'Editorial-grade WordPress theme with custom attorney directory, practice area filtering, and zero third-party page builders.',
    clientName: 'Veritas Partners',
    industry: 'Legal & Advisory',
    year: '2025',
    featured: true,
    projectUrl: 'https://yugtechs.com/portfolio/veritas-legal-wordpress',
    featuredImage: null,
    categories: [{ slug: 'wordpress', name: 'WordPress' }],
    technologies: [
      { slug: 'wordpress', name: 'WordPress' },
      { slug: 'acf-pro', name: 'ACF Pro' },
      { slug: 'gutenberg', name: 'Gutenberg' },
    ],
    content: '<p>Bespoke WordPress architecture designed for long-form thought leadership and strict accessibility compliance.</p>',
    challenge:
      '<p>Partners struggled to update bios, case wins, and publications inside an aging theme loaded with conflicting plugins.</p>',
    solution:
      '<p>We consolidated 22 plugins down to 6, delivered custom CPTs for Attorneys and Insights, and crafted native ACF Gutenberg blocks mirroring the exact front-end typography.</p>',
    results: [
      { metric: '22→6', label: 'Plugins Consolidated' },
      { metric: '100', label: 'Accessibility Score' },
      { metric: '+61%', label: 'Organic Traffic (6 mo)' },
    ],
    gallery: [],
    relatedProjects: [],
    seo: makeSeo(
      'Veritas Partners — Custom WordPress Theme | YugTechs',
      'Zero-bloat WordPress theme built with ACF Pro and native Gutenberg blocks.',
      '/portfolio/veritas-legal-wordpress',
    ),
  },
  {
    id: 204,
    slug: 'pulseboard-mern-saas',
    title: 'PulseBoard — Multi-Tenant SaaS Operations App',
    shortDescription:
      'Full-stack MERN web application for field service scheduling, automated invoicing, and real-time technician dispatch.',
    clientName: 'PulseBoard',
    industry: 'SaaS / Field Ops',
    year: '2025',
    featured: true,
    projectUrl: 'https://yugtechs.com/portfolio/pulseboard-mern-saas',
    featuredImage: null,
    categories: [{ slug: 'web-application', name: 'Web Application' }],
    technologies: [
      { slug: 'nodejs', name: 'Node.js' },
      { slug: 'react', name: 'React.js' },
      { slug: 'mongodb', name: 'MongoDB' },
    ],
    content: '<p>End-to-end SaaS dashboard replacing fragmented spreadsheets and manual job assignment emails.</p>',
    challenge:
      '<p>Dispatchers spent hours coordinating schedules across five regions with no unified SLA tracking or billing trail.</p>',
    solution:
      '<p>We designed role-based REST APIs in Node.js/Express with MongoDB aggregation pipelines, paired with a responsive React + Redux Toolkit operator workspace.</p>',
    results: [
      { metric: '14 hrs', label: 'Saved Weekly / Team' },
      { metric: '99.95%', label: 'API Uptime' },
      { metric: '1,200+', label: 'Daily Active Jobs' },
    ],
    gallery: [],
    relatedProjects: [],
    seo: makeSeo(
      'PulseBoard — MERN Stack SaaS Application | YugTechs',
      'Multi-tenant field operations SaaS built with Node.js, Express, MongoDB, and React.',
      '/portfolio/pulseboard-mern-saas',
    ),
  },
  {
    id: 205,
    slug: 'nordic-build-webflow',
    title: 'Nordic Build — Webflow Design System & CMS',
    shortDescription:
      'Client-First Webflow marketing site with fluid scroll choreography, modular CMS collections, and HubSpot lead routing.',
    clientName: 'Nordic Build Studio',
    industry: 'Architecture',
    year: '2025',
    featured: false,
    projectUrl: 'https://yugtechs.com/portfolio/nordic-build-webflow',
    featuredImage: null,
    categories: [{ slug: 'webflow', name: 'Webflow' }],
    technologies: [
      { slug: 'webflow', name: 'Webflow' },
      { slug: 'gsap', name: 'GSAP' },
    ],
    content: '<p>Editorial showcase crafted for an architecture firm needing complete visual autonomy in Webflow.</p>',
    challenge:
      '<p>Their previous portfolio lacked mobile polish and required developer edits to publish new project galleries.</p>',
    solution:
      '<p>We delivered a clean Client-First Webflow build with reusable symbol components, responsive image optimization, and direct CRM webhook integration.</p>',
    results: [
      { metric: '96', label: 'Desktop Performance' },
      { metric: '+49%', label: 'Qualified Leads' },
      { metric: '100%', label: 'Editor Self-Service' },
    ],
    gallery: [],
    relatedProjects: [],
    seo: makeSeo(
      'Nordic Build — Webflow Website & CMS | YugTechs',
      'Client-First Webflow build with CMS collections and HubSpot integration.',
      '/portfolio/nordic-build-webflow',
    ),
  },
  {
    id: 206,
    slug: 'solaris-clinic-elementor',
    title: 'Solaris Health — Multi-Location Elementor Pro Portal',
    shortDescription:
      'High-converting healthcare website built with Elementor Pro Theme Builder, structured service schema, and online booking.',
    clientName: 'Solaris Health Clinics',
    industry: 'Healthcare',
    year: '2025',
    featured: false,
    projectUrl: 'https://yugtechs.com/portfolio/solaris-clinic-elementor',
    featuredImage: null,
    categories: [{ slug: 'wordpress', name: 'WordPress' }],
    technologies: [
      { slug: 'wordpress', name: 'WordPress' },
      { slug: 'elementor', name: 'Elementor Pro' },
    ],
    content: '<p>Clean, accessible patient portal supporting 6 clinic locations with fast appointment discovery.</p>',
    challenge:
      '<p>Patients abandoned booking flows on mobile because location details, doctors, and insurance info were buried.</p>',
    solution:
      '<p>We engineered custom Elementor Pro templates tied to ACF fields, trimmed unused CSS/JS, and implemented local MedicalClinic JSON-LD schema.</p>',
    results: [
      { metric: '+54%', label: 'Online Bookings' },
      { metric: '1.8s', label: 'Largest Contentful Paint' },
      { metric: '6', label: 'Clinic Hubs Unified' },
    ],
    gallery: [],
    relatedProjects: [],
    seo: makeSeo(
      'Solaris Health — Elementor Pro Healthcare Website | YugTechs',
      'Fast, accessible multi-location healthcare website built with Elementor Pro and ACF.',
      '/portfolio/solaris-clinic-elementor',
    ),
  },
];

const relatedProjectsSubset = SEED_PROJECTS.slice(0, 2);

export const SEED_SERVICES: ServiceDetail[] = [
  {
    id: 101,
    slug: 'wordpress-development',
    title: 'WordPress Development',
    excerpt: 'Production-ready WordPress engineering focused on speed, clean architecture, security, and effortless content editing.',
    shortSummary: 'End-to-end WordPress sites built without bloated plugins — tailored for teams that publish daily.',
    icon: 'globe',
    badge: 'Core',
    featuredImage: null,
    categories: [{ slug: 'cms', name: 'CMS & WordPress' }],
    technologies: [
      { slug: 'wordpress', name: 'WordPress' },
      { slug: 'acf-pro', name: 'ACF Pro' },
      { slug: 'rank-math', name: 'Rank Math' },
    ],
    features: [
      { title: 'Clean PHP Architecture', description: 'Modular theme structure with strict sanitization, escaping, and WordPress coding standards.' },
      { title: 'Plugin Minimalism', description: 'We replace fragile plugin stacks with lightweight, maintainable native functionality.' },
      { title: 'SEO & Core Web Vitals', description: 'Semantic markup, Rank Math integration, optimized media sizes, and caching readiness.' },
    ],
    content: '<p>We engineer WordPress platforms that scale cleanly from startup marketing sites to high-traffic editorial hubs.</p>',
    blocks: [],
    relatedProjects: relatedProjectsSubset,
    seo: makeSeo('WordPress Development Services | YugTechs', 'Custom, fast, secure WordPress development built with clean engineering standards.', '/services/wordpress-development'),
  },
  {
    id: 102,
    slug: 'custom-wordpress-theme-development',
    title: 'Custom WordPress Theme Development',
    excerpt: 'Bespoke themes coded from Figma to pixel-accurate, fast-loading WordPress experiences.',
    shortSummary: 'Zero multipurpose theme bloat — custom themes built strictly around your design system and content model.',
    icon: 'layers',
    badge: 'Popular',
    featuredImage: null,
    categories: [{ slug: 'cms', name: 'CMS & WordPress' }],
    technologies: [{ slug: 'wordpress', name: 'WordPress' }, { slug: 'tailwind', name: 'Tailwind CSS' }],
    features: [
      { title: 'Figma-to-WordPress Precision', description: 'Responsive typography, spacing tokens, and interactive polish matched to your brand.' },
      { title: 'Reusable theme.json Tokens', description: 'Consistent color palettes, layouts, and editor controls inside Gutenberg.' },
      { title: 'Easy Long-Term Maintenance', description: 'Clear folder structure and documentation any developer can extend.' },
    ],
    content: '<p>Every line of CSS, JS, and PHP serves your site—nothing extraneous.</p>',
    blocks: [],
    relatedProjects: [SEED_PROJECTS[2]],
    seo: makeSeo('Custom WordPress Theme Development | YugTechs', 'Bespoke WordPress themes engineered from scratch for speed and brand fidelity.', '/services/custom-wordpress-theme-development'),
  },
  {
    id: 103,
    slug: 'acf-gutenberg-development',
    title: 'ACF & Gutenberg Development',
    excerpt: 'Reusable ACF Pro block libraries and Local JSON schemas that empower editors to build pages safely.',
    shortSummary: 'Component-driven page building inside native Gutenberg with strict design guardrails.',
    icon: 'blocks',
    badge: 'Specialty',
    featuredImage: null,
    categories: [{ slug: 'cms', name: 'CMS & WordPress' }],
    technologies: [{ slug: 'acf-pro', name: 'ACF Pro' }, { slug: 'gutenberg', name: 'Gutenberg' }],
    features: [
      { title: 'ACF Local JSON Sync', description: 'Version-controlled field groups deploy cleanly across dev, staging, and production.' },
      { title: 'Editor-Friendly Previews', description: 'Clear block previews, tabs, and helper descriptions so teams never guess.' },
      { title: 'Flexible Page Composition', description: 'Assemble landing pages freely without breaking responsiveness or brand styling.' },
    ],
    content: '<p>Turn WordPress into a true modular design system with ACF Pro blocks.</p>',
    blocks: [],
    relatedProjects: [SEED_PROJECTS[0], SEED_PROJECTS[2]],
    seo: makeSeo('ACF Pro & Gutenberg Block Development | YugTechs', 'Custom reusable ACF Pro blocks with Local JSON sync and clean Gutenberg editing.', '/services/acf-gutenberg-development'),
  },
  {
    id: 104,
    slug: 'headless-wordpress-development',
    title: 'Headless WordPress Development',
    excerpt: 'Decoupled WordPress REST API backends paired with blazing-fast Next.js frontends.',
    shortSummary: 'Editorial freedom of WordPress combined with the speed, security, and interactivity of Next.js.',
    icon: 'cpu',
    badge: 'Featured',
    featuredImage: null,
    categories: [{ slug: 'cms', name: 'CMS & WordPress' }],
    technologies: [{ slug: 'nextjs', name: 'Next.js' }, { slug: 'wordpress', name: 'WordPress' }, { slug: 'acf-pro', name: 'ACF Pro' }],
    features: [
      { title: 'Custom REST API Layer', description: 'Clean typed endpoints returning parsed ACF blocks, media objects, and Rank Math SEO.' },
      { title: 'On-Demand ISR Revalidation', description: 'Instant cache invalidation via secure WordPress webhooks when editors hit Update.' },
      { title: 'Hardened Security Posture', description: 'Isolated CMS origin, strict CORS, restricted user endpoints, and zero frontend WP exposure.' },
    ],
    content: '<p>Get sub-second edge performance without giving up the CMS your team already loves.</p>',
    blocks: [],
    relatedProjects: [SEED_PROJECTS[0]],
    seo: makeSeo('Headless WordPress Development with Next.js | YugTechs', 'Decoupled WordPress REST API + Next.js App Router architectures engineered for Core Web Vitals.', '/services/headless-wordpress-development'),
  },
  {
    id: 105,
    slug: 'elementor-pro-development',
    title: 'Elementor & Elementor Pro Development',
    excerpt: 'Fast, clean Elementor Pro websites powered by Theme Builder, ACF dynamic tags, and performance tuning.',
    shortSummary: 'Campaign-ready WordPress sites structured for rapid visual updates without sacrificing speed.',
    icon: 'layers',
    featuredImage: null,
    categories: [{ slug: 'cms', name: 'CMS & WordPress' }],
    technologies: [{ slug: 'elementor', name: 'Elementor Pro' }, { slug: 'wordpress', name: 'WordPress' }],
    features: [
      { title: 'Dynamic Theme Builder', description: 'Single templates for services, case studies, headers, and popups mapped to ACF fields.' },
      { title: 'Core Web Vitals Cleanup', description: 'Asset trimming, font optimization, and responsive container hierarchy.' },
      { title: 'Global Style Systems', description: 'Unified fonts and color tokens so site-wide updates take seconds.' },
    ],
    content: '<p>Elementor Pro done properly—lean, structured, and easy for internal marketing teams.</p>',
    blocks: [],
    relatedProjects: [SEED_PROJECTS[5]],
    seo: makeSeo('Elementor & Elementor Pro Development | YugTechs', 'Performance-tuned Elementor Pro sites with dynamic ACF integration.', '/services/elementor-pro-development'),
  },
  {
    id: 106,
    slug: 'webflow-development',
    title: 'Webflow Development',
    excerpt: 'Client-First Webflow builds with responsive interactions, CMS collections, and CRM integrations.',
    shortSummary: 'Designer-grade Webflow sites built cleanly so your team can iterate without technical debt.',
    icon: 'globe',
    featuredImage: null,
    categories: [{ slug: 'frontend', name: 'Frontend & No-Code' }],
    technologies: [{ slug: 'webflow', name: 'Webflow' }, { slug: 'gsap', name: 'GSAP' }],
    features: [
      { title: 'Client-First Naming', description: 'Scalable CSS class systems that remain readable as your site grows.' },
      { title: 'Custom Interactions & GSAP', description: 'Purposeful motion choreography that honors prefers-reduced-motion.' },
      { title: 'HubSpot & Webhook Routing', description: 'Automated form pipelines directly into your sales and analytics stack.' },
    ],
    content: '<p>Visual control with production engineering rigor.</p>',
    blocks: [],
    relatedProjects: [SEED_PROJECTS[4]],
    seo: makeSeo('Webflow Development Agency | YugTechs', 'Client-First Webflow development with CMS collections and smooth interactions.', '/services/webflow-development'),
  },
  {
    id: 107,
    slug: 'shopify-development',
    title: 'Shopify Development',
    excerpt: 'Custom Shopify Online Store 2.0 themes, subscriptions, migrations, and conversion-focused storefronts.',
    shortSummary: 'Fast, high-converting e-commerce stores engineered to lift average order value and repeat purchases.',
    icon: 'shopping-bag',
    badge: 'E-commerce',
    featuredImage: null,
    categories: [{ slug: 'ecommerce', name: 'E-commerce' }],
    technologies: [{ slug: 'shopify', name: 'Shopify' }, { slug: 'tailwind', name: 'Tailwind CSS' }],
    features: [
      { title: 'Custom OS 2.0 Themes', description: 'Flexible sections on every page with minimal app bloat and rapid mobile loads.' },
      { title: 'Subscriptions & Upsells', description: 'Cart drawer cross-sells, bundles, and seamless recurring purchase flows.' },
      { title: 'Platform Migrations', description: 'Clean WooCommerce-to-Shopify migrations preserving SEO redirects and customer history.' },
    ],
    content: '<p>Built for merchants who care about both brand storytelling and checkout speed.</p>',
    blocks: [],
    relatedProjects: [SEED_PROJECTS[1]],
    seo: makeSeo('Shopify Development & E-commerce | YugTechs', 'Custom Shopify themes, migrations, and conversion-focused storefronts.', '/services/shopify-development'),
  },
  {
    id: 108,
    slug: 'mern-stack-development',
    title: 'MERN Stack Development',
    excerpt: 'Full-stack MongoDB, Express, React, and Node.js applications engineered for reliability and growth.',
    shortSummary: 'APIs, dashboards, and SaaS backends designed for clean scaling and real-time workflows.',
    icon: 'cpu',
    featuredImage: null,
    categories: [{ slug: 'fullstack', name: 'Full-Stack & Apps' }],
    technologies: [{ slug: 'nodejs', name: 'Node.js' }, { slug: 'react', name: 'React.js' }, { slug: 'mongodb', name: 'MongoDB' }],
    features: [
      { title: 'Secure REST & Auth APIs', description: 'JWT/session authentication, RBAC permissions, input validation, and rate limiting.' },
      { title: 'Scalable Data Modeling', description: 'Indexed MongoDB schemas and aggregation pipelines tuned for real workloads.' },
      { title: 'Modern React Dashboards', description: 'Typed Redux Toolkit + RTK Query frontends with snappy optimistic updates.' },
    ],
    content: '<p>Production Node.js and React engineering tailored to your internal or customer-facing product.</p>',
    blocks: [],
    relatedProjects: [SEED_PROJECTS[3]],
    seo: makeSeo('Node.js & MERN Stack Development | YugTechs', 'Full-stack MongoDB, Express, React, and Node.js web applications built for scale.', '/services/mern-stack-development'),
  },
  {
    id: 109,
    slug: 'nextjs-development',
    title: 'Next.js Development',
    excerpt: 'High-speed React & Next.js App Router web applications with TypeScript, ISR, and technical SEO.',
    shortSummary: 'Server-first web experiences that deliver crisp UX, strong Core Web Vitals, and clean maintainability.',
    icon: 'code-2',
    badge: 'Popular',
    featuredImage: null,
    categories: [{ slug: 'frontend', name: 'Frontend & No-Code' }],
    technologies: [{ slug: 'nextjs', name: 'Next.js' }, { slug: 'react', name: 'React.js' }, { slug: 'tailwind', name: 'Tailwind CSS' }],
    features: [
      { title: 'App Router & Server Components', description: 'Ship less client JavaScript while keeping interactive islands snappy.' },
      { title: 'TypeScript & Redux Toolkit', description: 'End-to-end typed API contracts with RTK Query caching.' },
      { title: 'Technical SEO Built In', description: 'Dynamic generateMetadata, XML sitemaps, structured JSON-LD, and canonical hygiene.' },
    ],
    content: '<p>Our flagship frontend stack for marketing sites, SaaS products, and headless commerce.</p>',
    blocks: [],
    relatedProjects: [SEED_PROJECTS[0]],
    seo: makeSeo('Next.js & React.js Development Services | YugTechs', 'Production Next.js App Router websites and web apps built with TypeScript and Tailwind CSS.', '/services/nextjs-development'),
  },
  {
    id: 110,
    slug: 'custom-web-application-development',
    title: 'Custom Web Application Development',
    excerpt: 'Tailored portals, booking engines, internal tools, and third-party API integrations built around your workflow.',
    shortSummary: 'When off-the-shelf SaaS hits its limits, we architect software that fits your operations exactly.',
    icon: 'code-2',
    featuredImage: null,
    categories: [{ slug: 'fullstack', name: 'Full-Stack & Apps' }],
    technologies: [{ slug: 'nodejs', name: 'Node.js' }, { slug: 'nextjs', name: 'Next.js' }, { slug: 'react', name: 'React.js' }],
    features: [
      { title: 'Workflow-First Discovery', description: 'We map permissions, edge cases, and integrations before writing a line of code.' },
      { title: 'Third-Party API Integrations', description: 'Stripe, CRMs, ERPs, email providers, webhooks, and headless CMS pipelines.' },
      { title: 'Testing & Launch Support', description: 'CI-friendly codebases, deployment checklists, and ongoing iteration support.' },
    ],
    content: '<p>Pragmatic, well-documented custom software that removes manual bottlenecks.</p>',
    blocks: [],
    relatedProjects: [SEED_PROJECTS[3]],
    seo: makeSeo('Custom Web Application Development | YugTechs', 'Bespoke web applications, portals, and API integrations designed around real business workflows.', '/services/custom-web-application-development'),
  },
];

export const SEED_POSTS: PostDetail[] = [
  {
    id: 301,
    slug: 'headless-wordpress-vs-traditional-wordpress',
    title: 'Headless WordPress vs. Traditional Themes: When to Decouple',
    excerpt: 'A practical engineering framework for deciding whether your next WordPress project belongs on a custom block theme or Next.js.',
    date: '2026-12-18T09:00:00Z',
    readingTime: 6,
    featured: true,
    author: { name: 'YugTechs Engineering', avatar: '' },
    featuredImage: null,
    categories: [{ slug: 'headless-cms', name: 'Headless CMS' }],
    content: `
      <p>Choosing between a traditional custom WordPress theme and a decoupled headless architecture comes down to performance targets, team workflow, and integration complexity—not hype.</p>
      <h2>When Traditional WordPress Wins</h2>
      <p>If your team relies heavily on visual plugins, WooCommerce extensions, or wants a single hosting bill with minimal DevOps overhead, a lean custom ACF + Gutenberg theme is often the smartest investment.</p>
      <h2>When Headless WordPress + Next.js Wins</h2>
      <p>Decoupling shines when you need sub-second page transitions, custom React interactivity, multi-channel content delivery, or strict isolation between your CMS and public-facing web traffic.</p>
      <h3>Key Architectural Safeguards</h3>
      <ul>
        <li>Expose clean, normalized REST endpoints under a custom namespace instead of chaining raw WP calls.</li>
        <li>Sync Rank Math metadata and canonical URLs directly into Next.js <code>generateMetadata()</code>.</li>
        <li>Wire on-demand ISR revalidation webhooks so editors see updates in seconds.</li>
      </ul>
    `,
    relatedPosts: [],
    seo: makeSeo(
      'Headless WordPress vs Traditional Themes | YugTechs Blog',
      'Learn when to choose headless WordPress with Next.js versus a custom ACF Gutenberg theme.',
      '/blog/headless-wordpress-vs-traditional-wordpress',
      'article',
    ),
  },
  {
    id: 302,
    slug: 'acf-pro-local-json-workflow',
    title: 'Structuring ACF Pro Blocks with Local JSON for Zero-Friction Deploys',
    excerpt: 'How to version-control every field group, keep block previews crisp, and prevent staging-to-production schema drift.',
    date: '2026-12-10T09:00:00Z',
    readingTime: 5,
    featured: true,
    author: { name: 'YugTechs Engineering', avatar: '' },
    featuredImage: null,
    categories: [{ slug: 'wordpress', name: 'WordPress' }],
    content: `
      <p>ACF Local JSON is one of the highest-leverage habits in professional WordPress development. Instead of clicking through admin screens on three environments, field schemas live directly in Git.</p>
      <h2>Why Deterministic Field Keys Matter</h2>
      <p>Using predictable prefixes like <code>field_yt_hero_headline</code> avoids merge conflicts and guarantees your REST transformers and frontend TypeScript types stay aligned.</p>
      <h2>Keeping Previews Fast</h2>
      <p>In headless builds, Gutenberg previews don't need heavy frontend bundles—escaped, styled card previews communicate structure immediately to editors.</p>
    `,
    relatedPosts: [],
    seo: makeSeo(
      'ACF Pro Local JSON Block Workflow | YugTechs Blog',
      'Best practices for structuring ACF Pro Gutenberg blocks with Local JSON in Git.',
      '/blog/acf-pro-local-json-workflow',
      'article',
    ),
  },
  {
    id: 303,
    slug: 'nextjs-core-web-vitals-checklist',
    title: 'The Next.js App Router Core Web Vitals Checklist We Ship With',
    excerpt: 'Font loading, Server Components, image sizing, and GSAP motion rules that consistently keep sites in the 95+ Lighthouse range.',
    date: '2026-12-02T09:00:00Z',
    readingTime: 4,
    featured: false,
    author: { name: 'YugTechs Engineering', avatar: '' },
    featuredImage: null,
    categories: [{ slug: 'performance', name: 'Performance' }],
    content: `
      <p>Fast sites rarely happen by accident. Every YugTechs launch runs through the same Core Web Vitals checklist before handoff.</p>
      <h2>Keep Client Components Narrow</h2>
      <p>Render layout sections, prose, and lists as Server Components by default. Reserve <code>'use client'</code> for interactive filters, accordions, forms, and scroll animations.</p>
      <h2>Respect Reduced Motion & GPU Compositing</h2>
      <p>Animate only <code>transform</code> and <code>opacity</code> with GSAP ScrollTrigger, and disable non-essential motion cleanly whenever <code>prefers-reduced-motion: reduce</code> is active.</p>
    `,
    relatedPosts: [],
    seo: makeSeo(
      'Next.js Core Web Vitals Checklist | YugTechs Blog',
      'Practical checklist for keeping Next.js App Router sites fast and accessible.',
      '/blog/nextjs-core-web-vitals-checklist',
      'article',
    ),
  },
  {
    id: 304,
    slug: 'rank-math-headless-nextjs-seo',
    title: 'Integrating Rank Math SEO Cleanly in a Headless Next.js Site',
    excerpt: 'Avoiding canonical mismatches, duplicate titles, and missing Open Graph tags when WordPress runs headless.',
    date: '2026-11-24T09:00:00Z',
    readingTime: 5,
    featured: false,
    author: { name: 'YugTechs Engineering', avatar: '' },
    featuredImage: null,
    categories: [{ slug: 'seo', name: 'SEO' }],
    content: `
      <p>Rank Math excels inside WordPress, but headless frontends need a clean metadata bridge so search engines always see accurate production URLs instead of CMS subdomain links.</p>
      <h2>Watch Out for Root Trailing Slashes</h2>
      <p>Next.js 15's default <code>metadataBase</code> resolver strips the trailing slash from root canonicals. Always verify your rendered <code>&lt;link rel="canonical"&gt;</code> matches the browser URL exactly.</p>
      <h2>Emit Structured Data Explicitly</h2>
      <p>Pair Rank Math meta tags with clean JSON-LD components for <code>Organization</code>, <code>WebSite</code>, <code>Service</code>, <code>Article</code>, and <code>FAQPage</code>.</p>
    `,
    relatedPosts: [],
    seo: makeSeo(
      'Rank Math SEO with Headless Next.js | YugTechs Blog',
      'How to wire Rank Math metadata, canonicals, and JSON-LD schema into Next.js App Router.',
      '/blog/rank-math-headless-nextjs-seo',
      'article',
    ),
  },
];

export const SEED_PAGES: Record<string, PageResponse> = {
  home: {
    id: 1,
    slug: 'home',
    title: 'Home',
    modified: nowIso,
    breadcrumbs: [{ label: 'Home', href: '/' }],
    seo: makeSeo(
      'YugTechs — Headless WordPress & Next.js Digital Agency',
      'Custom WordPress themes, ACF Pro & Gutenberg blocks, Headless CMS, Webflow, Shopify, MERN stack, and Next.js engineering.',
      '/',
    ),
    blocks: [
      {
        id: 'seed-hero',
        blockName: 'acf/yugtechs-hero',
        attrs: { anchor: 'hero' },
        data: {
          eyebrow: 'Digital Engineering Studio',
          headline: 'Web platforms engineered for speed, scale, and editorial freedom.',
          subheadline:
            'We design and build custom WordPress themes, ACF Pro block systems, headless CMS platforms, Shopify stores, Webflow sites, and Next.js web applications.',
          primary_cta: { title: 'Start a Project', url: '/contact' },
          secondary_cta: { title: 'Explore Work', url: '/portfolio' },
          metrics: [
            { value: '60+', label: 'Projects Shipped' },
            { value: '95+', label: 'Avg. Lighthouse' },
            { value: '6 yrs', label: 'CMS & JS Focus' },
            { value: '24h', label: 'Response Time' },
          ],
        },
      },
      {
        id: 'seed-logos',
        blockName: 'acf/yugtechs-logo-carousel',
        attrs: {},
        data: {
          heading: 'Trusted by product teams, founders, and growing brands',
          marquee_speed: 30,
          logos: [
            { name: 'Koshi Pay' },
            { name: 'Everest Roasters' },
            { name: 'Veritas Partners' },
            { name: 'PulseBoard' },
            { name: 'Nordic Build' },
            { name: 'Solaris Health' },
          ],
        },
      },
      {
        id: 'seed-intro',
        blockName: 'acf/yugtechs-introduction',
        attrs: { anchor: 'intro' },
        data: {
          eyebrow: 'Who We Are',
          heading: 'Built by engineers who care equally about clean code and calm editorial UX.',
          body: '<p>Most agency websites look great on launch day and become brittle a month later. YugTechs takes a systems approach: reusable components, typed API contracts, minimal plugin stacks, and documentation your team can actually use.</p><p>Whether you need a custom WordPress theme your marketers love or a headless Next.js application connected to complex APIs, we build foundations meant to last.</p>',
          highlights: [
            { value: 'Zero', label: 'Page-builder bloat' },
            { value: '100%', label: 'Dynamic CMS sections' },
            { value: 'AA+', label: 'Accessibility focus' },
          ],
          cta: { title: 'More About YugTechs', url: '/about' },
        },
      },
      {
        id: 'seed-services',
        blockName: 'acf/yugtechs-services-grid',
        attrs: { anchor: 'services' },
        data: {
          eyebrow: 'Capabilities',
          heading: 'Full-spectrum web development & CMS engineering.',
          subheading: 'Every engagement pairs strong technical architecture with clean, conversion-focused design.',
          columns: 3,
          show_cta: true,
          services: SEED_SERVICES.slice(0, 6),
        },
      },
      {
        id: 'seed-tech',
        blockName: 'acf/yugtechs-technology-stack',
        attrs: { anchor: 'stack' },
        data: {
          eyebrow: 'Technology Stack',
          heading: 'Proven tools chosen for speed and maintainability.',
          subheading: 'Explore the platforms and frameworks we deploy in production every week.',
          groups: [
            {
              label: 'CMS & Commerce',
              items: [
                { name: 'WordPress', description: 'Custom themes, CPTs, taxonomies & REST API' },
                { name: 'ACF Pro', description: 'Modular blocks & Local JSON workflows' },
                { name: 'Gutenberg', description: 'Native editor experience & theme.json tokens' },
                { name: 'Shopify', description: 'Online Store 2.0 themes & subscriptions' },
                { name: 'Webflow', description: 'Client-First builds & CMS collections' },
                { name: 'Elementor Pro', description: 'Lean Theme Builder & dynamic tags' },
                { name: 'Rank Math SEO', description: 'Structured metadata & schema control' },
                { name: 'WooCommerce', description: 'Custom checkout & catalog workflows' },
              ],
            },
            {
              label: 'Frontend & Motion',
              items: [
                { name: 'Next.js', description: 'App Router, Server Components & ISR' },
                { name: 'React.js', description: 'Composable UI architectures & hooks' },
                { name: 'TypeScript', description: 'End-to-end typed API contracts' },
                { name: 'Tailwind CSS', description: 'Consistent, lightweight design systems' },
                { name: 'Redux Toolkit', description: 'Predictable state & RTK Query caching' },
                { name: 'GSAP', description: 'ScrollTrigger choreography & reveals' },
                { name: 'Lenis', description: 'Smooth, accessible scrolling' },
                { name: 'Framer Motion', description: 'Crisp micro-interactions & transitions' },
              ],
            },
            {
              label: 'Backend & APIs',
              items: [
                { name: 'Node.js', description: 'Fast API services & webhook workers' },
                { name: 'Express.js', description: 'Clean RESTful routing & middleware' },
                { name: 'MongoDB', description: 'Flexible SaaS data modeling & indexing' },
                { name: 'REST APIs', description: 'Custom endpoints, auth & rate limiting' },
              ],
            },
          ],
        },
      },
      {
        id: 'seed-features',
        blockName: 'acf/yugtechs-features-grid',
        attrs: { anchor: 'why-yugtechs' },
        data: {
          eyebrow: 'Why Choose YugTechs',
          heading: 'Engineering standards that show up in your metrics.',
          subheading: 'We treat marketing sites and web apps with the same architectural discipline.',
          layout: 'bento',
          features: [
            {
              icon: 'layers',
              title: 'Truly Modular ACF & Component Architecture',
              description:
                'Every section is built as a reusable ACF block mapped 1:1 to a typed frontend component—so your team can launch landing pages in minutes without breaking layout consistency.',
              metric: '23+ Blocks',
            },
            {
              icon: 'zap',
              title: 'Core Web Vitals First',
              description: 'Server-first rendering, optimized fonts, lazy media, and minimal JavaScript by default.',
              metric: '95+ Score',
            },
            {
              icon: 'shield',
              title: 'Security & Clean Code',
              description: 'Sanitized inputs, escaped PHP, strict CORS, honeypot forms, and zero exposed secrets.',
              metric: 'Hardened',
            },
            {
              icon: 'sparkles',
              title: 'Purposeful Motion & UX',
              description: 'GSAP, Lenis, and Framer Motion tuned for clarity—never distracting or sluggish.',
              metric: 'A11y Safe',
            },
            {
              icon: 'check',
              title: 'SEO Built Into Every Route',
              description: 'Rank Math integration, dynamic metadata, canonicals, sitemaps, and structured JSON-LD.',
              metric: 'Rank Math',
            },
          ],
        },
      },
      {
        id: 'seed-portfolio',
        blockName: 'acf/yugtechs-portfolio-grid',
        attrs: { anchor: 'portfolio' },
        data: {
          eyebrow: 'Featured Work',
          heading: 'Selected case studies across CMS, commerce & web apps.',
          subheading: 'Real outcomes from decoupled WordPress, Shopify, Webflow, and MERN builds.',
          show_view_all: true,
          projects: SEED_PROJECTS.slice(0, 4),
        },
      },
      {
        id: 'seed-portfolio-showcase',
        blockName: 'acf/yugtechs-portfolio-showcase',
        attrs: { anchor: 'showcase' },
        data: {
          eyebrow: 'Interactive Showcase',
          heading: 'Swipe through recent case studies.',
          projects: SEED_PROJECTS,
        },
      },
      {
        id: 'seed-image-content',
        blockName: 'acf/yugtechs-image-and-content',
        attrs: { anchor: 'headless-architecture' },
        data: {
          eyebrow: 'Headless Architecture',
          heading: 'Keep WordPress for your team. Upgrade everything your visitors see.',
          content:
            '<p>Instead of fighting slow page builders or fragile plugin updates, we decouple WordPress cleanly behind a typed REST API and render your frontend with Next.js.</p><p>Editors keep the familiar WordPress workflow—pages, ACF blocks, Rank Math SEO, and media—while visitors experience instant transitions and strong Core Web Vitals.</p>',
          image_position: 'right',
          parallax: true,
          checklist: [
            { item: 'Every section managed with reusable ACF Pro blocks' },
            { item: 'Rank Math metadata & canonical URLs mapped automatically' },
            { item: 'On-demand ISR revalidation when editors hit Update' },
            { item: 'Isolated CMS origin with hardened REST endpoints' },
          ],
          cta: { title: 'Explore Headless WordPress', url: '/services/headless-wordpress-development' },
        },
      },
      {
        id: 'seed-video',
        blockName: 'acf/yugtechs-video-section',
        attrs: { anchor: 'walkthrough' },
        data: {
          eyebrow: 'Studio Walkthrough',
          heading: 'How we structure ACF blocks for effortless editing.',
          video_type: 'youtube',
          video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          caption: 'Replace this embed URL in WordPress with your own YugTechs studio walkthrough.',
        },
      },
      {
        id: 'seed-pricing',
        blockName: 'acf/yugtechs-pricing-section',
        attrs: { anchor: 'pricing' },
        data: {
          eyebrow: 'Engagement Models',
          heading: 'Clear starting points for every stage.',
          subheading: 'Flexible fixed-scope builds or dedicated monthly engineering retainers.',
          billing_toggle: true,
          tiers: [
            {
              name: 'Launch Site',
              price: '$2,500',
              yearly_price: '$2,200/mo',
              description: 'Ideal for startups needing a sharp, editable WordPress or Webflow site.',
              features: [
                'Up to 5 custom pages',
                'Reusable ACF / CMS sections',
                'Rank Math / technical SEO setup',
                'Responsive & Core Web Vitals tuned',
              ],
              cta: { title: 'Discuss Launch Scope', url: '/contact' },
              highlighted: false,
            },
            {
              name: 'Headless Platform',
              price: '$6,500',
              yearly_price: '$5,400/mo',
              description: 'Decoupled WordPress + Next.js with custom blocks, REST API, and motion.',
              features: [
                'Full custom ACF Pro block library',
                'Next.js App Router + RTK Query',
                'Rank Math SEO + JSON-LD schema',
                'On-demand ISR webhook setup',
              ],
              cta: { title: 'Start Headless Build', url: '/contact' },
              highlighted: true,
            },
            {
              name: 'Custom App / Store',
              price: '$9,000+',
              yearly_price: '$7,500/mo',
              description: 'Tailored MERN SaaS products, custom APIs, or high-converting Shopify OS 2.0 stores.',
              features: [
                'Discovery & architecture sprint',
                'Custom backend APIs & auth',
                'Payment & CRM integrations',
                'QA, deployment & handoff docs',
              ],
              cta: { title: 'Book Technical Call', url: '/contact' },
              highlighted: false,
            },
          ],
        },
      },
      {
        id: 'seed-process',
        blockName: 'acf/yugtechs-process-steps',
        attrs: { anchor: 'process' },
        data: {
          eyebrow: 'Our Process',
          heading: 'A predictable path from discovery to launch.',
          subheading: 'Clear milestones, weekly demos, and zero last-minute surprises.',
          steps: [
            {
              number: '01',
              title: 'Discovery & Architecture',
              description: 'We audit goals, content models, SEO requirements, and integrations before writing code.',
              duration: 'Week 1',
              deliverables: ['Technical spec', 'Content model', 'Site map'],
            },
            {
              number: '02',
              title: 'UX & Design System',
              description: 'Typography, color tokens, responsive layouts, and interactive component states.',
              duration: 'Week 2',
              deliverables: ['Component library', 'Key page designs', 'Motion plan'],
            },
            {
              number: '03',
              title: 'CMS & Frontend Build',
              description: 'Parallel development of ACF blocks, CPTs, REST APIs, and Next.js / Shopify / Webflow UI.',
              duration: 'Weeks 3–5',
              deliverables: ['ACF Local JSON', 'Responsive pages', 'Integrations'],
            },
            {
              number: '04',
              title: 'QA, SEO & Launch',
              description: 'Performance audits, accessibility checks, Rank Math setup, redirects, and smooth deployment.',
              duration: 'Week 6',
              deliverables: ['CWV audit', 'SEO checklist', 'Team handoff'],
            },
          ],
        },
      },
      {
        id: 'seed-stats',
        blockName: 'acf/yugtechs-statistics',
        attrs: { anchor: 'stats' },
        data: {
          eyebrow: 'By The Numbers',
          heading: 'Measurable quality across every launch.',
          variant: 'dark',
          stats: [
            { value: 60, suffix: '+', label: 'Websites & Apps Delivered', description: 'Across SaaS, FinTech, retail & agencies.' },
            { value: 98, suffix: '%', label: 'On-Time Milestone Rate', description: 'Scoped realistically with weekly updates.' },
            { value: 23, suffix: '+', label: 'Reusable ACF Blocks', description: 'Ready for rapid page composition.' },
            { value: 24, suffix: 'h', label: 'Average Reply Time', description: 'Direct access to senior engineers.' },
          ],
        },
      },
      {
        id: 'seed-testimonials',
        blockName: 'acf/yugtechs-testimonials',
        attrs: { anchor: 'testimonials' },
        data: {
          eyebrow: 'Client Feedback',
          heading: 'What teams say after launching with YugTechs.',
          layout: 'carousel',
          testimonials: [
            {
              quote:
                'YugTechs turned our slow WordPress site into a headless Next.js platform our marketing team genuinely enjoys editing. Mobile LCP dropped under 1.2 seconds overnight.',
              author: 'Aarav Shrestha',
              role: 'Head of Growth',
              company: 'Koshi Pay',
              rating: 5,
            },
            {
              quote:
                'Their ACF block architecture cut our campaign launch cycle from two weeks to a single afternoon. Everything is clean, documented, and rock solid.',
              author: 'Maya Gurung',
              role: 'Managing Partner',
              company: 'Veritas Partners',
              rating: 5,
            },
            {
              quote:
                'The new Shopify storefront lifted subscription conversions by over 40% in the first quarter. Clear communication from kickoff through launch.',
              author: 'Daniel Park',
              role: 'Co-Founder',
              company: 'Everest Roasters',
              rating: 5,
            },
          ],
        },
      },
      {
        id: 'seed-faq',
        blockName: 'acf/yugtechs-faq-accordion',
        attrs: { anchor: 'faq' },
        data: {
          eyebrow: 'FAQ',
          heading: 'Common questions before we kick off.',
          enable_schema: true,
          faqs: [
            {
              question: 'Should we choose traditional WordPress or Headless WordPress with Next.js?',
              answer:
                '<p>If you want a single-server setup with heavy WooCommerce or plugin workflows, a custom ACF + Gutenberg theme is usually best. If peak speed, custom React interactivity, or strict CMS security isolation matter most, headless WordPress + Next.js is ideal.</p>',
            },
            {
              question: 'Will our team be able to edit every section without touching code?',
              answer:
                '<p>Yes. Every section we ship is mapped to reusable ACF Pro blocks or CMS collections, complete with clear labels, previews, and global settings for header, footer, and contact details.</p>',
            },
            {
              question: 'How do you handle SEO and Rank Math during migration?',
              answer:
                '<p>We wire Rank Math metadata, canonical URLs, Open Graph tags, XML sitemaps, structured JSON-LD schema, and 301 redirect maps so existing search equity carries over cleanly.</p>',
            },
            {
              question: 'What does a typical project timeline look like?',
              answer:
                '<p>Focused marketing sites typically launch in 3–5 weeks. Headless WordPress platforms, custom Shopify stores, and full-stack web apps generally range from 6–10 weeks depending on scope.</p>',
            },
          ],
        },
      },
      {
        id: 'seed-blog',
        blockName: 'acf/yugtechs-blog-grid',
        attrs: { anchor: 'insights' },
        data: {
          eyebrow: 'Insights',
          heading: 'Notes from our engineering team.',
          subheading: 'Practical guides on headless WordPress, ACF blocks, Next.js performance, and SEO.',
          show_view_all: true,
          posts: SEED_POSTS.slice(0, 3),
        },
      },
      {
        id: 'seed-cta',
        blockName: 'acf/yugtechs-cta-banner',
        attrs: { anchor: 'cta' },
        data: {
          eyebrow: 'Ready When You Are',
          heading: 'Let’s build a faster, smarter web platform for your brand.',
          body: 'Share your goals and timeline—we’ll respond within one business day with a practical technical plan.',
          primary_cta: { title: 'Start a Project', url: '/contact' },
          secondary_cta: { title: 'Browse Portfolio', url: '/portfolio' },
          variant: 'accent',
        },
      },
      {
        id: 'seed-newsletter',
        blockName: 'acf/yugtechs-newsletter',
        attrs: {},
        data: {
          heading: 'Engineering notes, once a month.',
          description: 'Short, practical posts on WordPress architecture, Next.js performance, and SEO. Zero spam.',
          placeholder: 'you@company.com',
          button_label: 'Subscribe',
        },
      },
    ],
  },

  about: {
    id: 2,
    slug: 'about',
    title: 'About Us',
    modified: nowIso,
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
    ],
    seo: makeSeo(
      'About YugTechs — Web Development & Digital Engineering Studio',
      'Meet the team behind YugTechs. Our story, mission, engineering philosophy, and standards.',
      '/about',
    ),
    blocks: [
      {
        id: 'about-intro',
        blockName: 'acf/yugtechs-introduction',
        attrs: {},
        data: {
          eyebrow: 'About YugTechs',
          heading: 'A focused digital engineering team built on craftsmanship and clarity.',
          body: '<p>YugTechs started with a simple observation: too many businesses were trapped between slow, fragile page-builder templates and over-engineered enterprise rebuilds.</p><p>We sit right in the sweet spot—pairing clean, scalable engineering (WordPress, ACF Pro, Next.js, Node.js, Shopify, Webflow) with sharp, intentional design that stays effortless for your team to manage.</p>',
          highlights: [
            { value: '60+', label: 'Shipped Launches' },
            { value: '10+', label: 'Core Specialties' },
            { value: 'Global', label: 'Remote Collaboration' },
          ],
        },
      },
      {
        id: 'about-values',
        blockName: 'acf/yugtechs-features-grid',
        attrs: {},
        data: {
          eyebrow: 'Mission & Values',
          heading: 'How we approach every project.',
          layout: 'grid',
          features: [
            {
              icon: 'layers',
              title: 'Maintainability Over Shortcuts',
              description: 'We write readable, modular code with ACF Local JSON and TypeScript so future updates stay inexpensive.',
            },
            {
              icon: 'zap',
              title: 'Performance as a Feature',
              description: 'Speed directly impacts conversions and search visibility. Every layout is built lean from day one.',
            },
            {
              icon: 'shield',
              title: 'Transparent Communication',
              description: 'Weekly Loom walkthroughs, clear milestones, and honest technical trade-offs at every decision point.',
            },
          ],
        },
      },
      {
        id: 'about-stats',
        blockName: 'acf/yugtechs-statistics',
        attrs: {},
        data: {
          eyebrow: 'Track Record',
          heading: 'Consistent delivery across industries.',
          variant: 'dark',
          stats: [
            { value: 60, suffix: '+', label: 'Completed Builds' },
            { value: 95, suffix: '+', label: 'Avg. Performance Score' },
            { value: 4, suffix: ' wk', label: 'Avg. Marketing Site Launch' },
            { value: 100, suffix: '%', label: 'Code Ownership' },
          ],
        },
      },
      {
        id: 'about-team',
        blockName: 'acf/yugtechs-team-members',
        attrs: {},
        data: {
          eyebrow: 'Leadership & Team',
          heading: 'Senior builders working directly with you.',
          subheading: 'No account-manager telephone—collaborate directly with the engineers and designers building your product.',
          members: [
            {
              name: 'Tamang Yug',
              role: 'Founder & Lead Engineer',
              bio: 'Specializes in headless WordPress, ACF Pro systems, Next.js architecture, and scalable web apps.',
            },
            {
              name: 'Sita Rai',
              role: 'Senior Frontend & Motion Developer',
              bio: 'Focused on React, TypeScript, Tailwind CSS design systems, GSAP choreography, and accessibility.',
            },
            {
              name: 'Rohan Thapa',
              role: 'Full-Stack & E-commerce Engineer',
              bio: 'Builds custom Node.js/MERN APIs, Shopify Online Store 2.0 themes, and third-party integrations.',
            },
            {
              name: 'Anisha KC',
              role: 'UI/UX Designer & Webflow Specialist',
              bio: 'Crafts crisp agency interfaces, Client-First Webflow sites, and conversion-focused user flows.',
            },
          ],
        },
      },
      {
        id: 'about-cta',
        blockName: 'acf/yugtechs-cta-banner',
        attrs: {},
        data: {
          eyebrow: 'Work With Us',
          heading: 'Have a website or web app on your roadmap?',
          body: 'Tell us what you are building and we will share honest recommendations and a clear estimate.',
          primary_cta: { title: 'Get in Touch', url: '/contact' },
          secondary_cta: { title: 'View Our Work', url: '/portfolio' },
          variant: 'accent',
        },
      },
    ],
  },

  contact: {
    id: 3,
    slug: 'contact',
    title: 'Contact',
    modified: nowIso,
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Contact', href: '/contact' },
    ],
    seo: makeSeo(
      'Contact YugTechs — Start Your Web Development Project',
      'Get in touch for custom WordPress, headless CMS, Webflow, Shopify, MERN, or Next.js development.',
      '/contact',
    ),
    blocks: [
      {
        id: 'contact-form',
        blockName: 'acf/yugtechs-contact-form',
        attrs: {},
        data: {
          eyebrow: 'Start a Project',
          heading: 'Tell us about what you are building.',
          description:
            'Share a quick overview of your goals, timeline, and stack. We respond to every inquiry within one business day.',
          submit_label: 'Send Project Inquiry',
          success_message: 'Thanks for reaching out! Our team will reply within one business day.',
        },
      },
      {
        id: 'contact-faq',
        blockName: 'acf/yugtechs-faq-accordion',
        attrs: {},
        data: {
          eyebrow: 'Before You Write',
          heading: 'Helpful details about working together.',
          enable_schema: true,
          faqs: [
            {
              question: 'Do you work with international clients and different time zones?',
              answer:
                '<p>Yes. We regularly collaborate with teams across North America, Europe, Australia, and Asia using async Loom updates and overlapping call windows.</p>',
            },
            {
              question: 'Can you audit or rescue an existing WordPress or Next.js site?',
              answer:
                '<p>Yes. We run focused performance, plugin, security, and SEO audits and can modernize existing themes incrementally without unnecessary downtime.</p>',
            },
            {
              question: 'Do you offer ongoing maintenance after launch?',
              answer:
                '<p>We offer flexible monthly retainers for updates, new ACF blocks, performance monitoring, and feature iterations.</p>',
            },
          ],
        },
      },
    ],
  },
};

export function getSeedServicesSummary(): ServiceSummary[] {
  return SEED_SERVICES.map(({ content: _c, blocks: _b, relatedProjects: _r, seo: _s, ...summary }) => summary);
}

export function getSeedProjectsResponse(params?: {
  category?: string;
  technology?: string;
  search?: string;
}): ProjectsListResponse {
  let items = [...SEED_PROJECTS];
  if (params?.category) {
    items = items.filter((p) => p.categories.some((c) => c.slug === params.category));
  }
  if (params?.technology) {
    items = items.filter((p) => p.technologies.some((t) => t.slug === params.technology));
  }
  if (params?.search) {
    const q = params.search.toLowerCase();
    items = items.filter(
      (p) => p.title.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q),
    );
  }

  const catMap = new Map<string, { slug: string; name: string; count: number }>();
  const techMap = new Map<string, { slug: string; name: string; count: number }>();
  for (const p of SEED_PROJECTS) {
    for (const c of p.categories) {
      const prev = catMap.get(c.slug);
      catMap.set(c.slug, { slug: c.slug, name: c.name, count: (prev?.count ?? 0) + 1 });
    }
    for (const t of p.technologies) {
      const prev = techMap.get(t.slug);
      techMap.set(t.slug, { slug: t.slug, name: t.name, count: (prev?.count ?? 0) + 1 });
    }
  }

  return {
    items: items.map(({ content: _c, challenge: _ch, solution: _so, results: _res, gallery: _g, relatedProjects: _r, seo: _s, ...summary }) => summary),
    total: items.length,
    totalPages: 1,
    page: 1,
    facets: {
      categories: Array.from(catMap.values()),
      technologies: Array.from(techMap.values()),
    },
  };
}

export function getSeedPostsResponse(params?: {
  category?: string;
  search?: string;
}): PostsListResponse {
  let items = [...SEED_POSTS];
  if (params?.category) {
    items = items.filter((p) => p.categories.some((c) => c.slug === params.category));
  }
  if (params?.search) {
    const q = params.search.toLowerCase();
    items = items.filter((p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q));
  }

  const catMap = new Map<string, { slug: string; name: string; count: number }>();
  for (const p of SEED_POSTS) {
    for (const c of p.categories) {
      const prev = catMap.get(c.slug);
      catMap.set(c.slug, { slug: c.slug, name: c.name, count: (prev?.count ?? 0) + 1 });
    }
  }

  return {
    items: items.map(({ content: _c, relatedPosts: _r, seo: _s, ...summary }) => summary),
    total: items.length,
    totalPages: 1,
    page: 1,
    categories: Array.from(catMap.values()),
  };
}

/**
 * Complete reference dataset for all 23 registered ACF blocks (acf/yugtechs-*).
 * Useful for local previews and copying exact field payloads into production WordPress.
 */
export const SEED_BLOCK_DATA: Record<string, Record<string, unknown>> = {
  'acf/yugtechs-announcement-bar': {
    enabled: true,
    message: 'Now booking Q1 builds — Headless WordPress, ACF Pro blocks, Shopify & Next.js.',
    link: { title: 'Book a call', url: '/contact' },
    dismissible: true,
    style_variant: 'dark',
  },
  'acf/yugtechs-hero': SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-hero')?.data ?? {},
  'acf/yugtechs-logo-carousel':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-logo-carousel')?.data ?? {},
  'acf/yugtechs-introduction':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-introduction')?.data ?? {},
  'acf/yugtechs-services-grid':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-services-grid')?.data ?? {},
  'acf/yugtechs-service-card': {
    title: 'Headless WordPress Development',
    description: 'Decoupled WordPress REST API paired with a blazing-fast Next.js App Router frontend.',
    icon: 'cpu',
    badge: 'Featured',
    featured: true,
    features: [
      { text: 'Typed custom REST endpoints' },
      { text: 'Reusable ACF Pro block system' },
      { text: 'On-demand ISR revalidation' },
    ],
    link: { title: 'Explore service', url: '/services/headless-wordpress-development' },
  },
  'acf/yugtechs-technology-stack':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-technology-stack')?.data ?? {},
  'acf/yugtechs-features-grid':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-features-grid')?.data ?? {},
  'acf/yugtechs-statistics':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-statistics')?.data ?? {},
  'acf/yugtechs-portfolio-grid':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-portfolio-grid')?.data ?? {},
  'acf/yugtechs-portfolio-showcase':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-portfolio-showcase')?.data ?? {},
  'acf/yugtechs-process-steps':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-process-steps')?.data ?? {},
  'acf/yugtechs-testimonials':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-testimonials')?.data ?? {},
  'acf/yugtechs-team-members':
    SEED_PAGES.about.blocks.find((b) => b.blockName === 'acf/yugtechs-team-members')?.data ?? {},
  'acf/yugtechs-faq-accordion':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-faq-accordion')?.data ?? {},
  'acf/yugtechs-cta-banner':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-cta-banner')?.data ?? {},
  'acf/yugtechs-image-and-content':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-image-and-content')?.data ?? {},
  'acf/yugtechs-video-section':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-video-section')?.data ?? {},
  'acf/yugtechs-pricing-section':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-pricing-section')?.data ?? {},
  'acf/yugtechs-blog-grid':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-blog-grid')?.data ?? {},
  'acf/yugtechs-contact-form':
    SEED_PAGES.contact.blocks.find((b) => b.blockName === 'acf/yugtechs-contact-form')?.data ?? {},
  'acf/yugtechs-newsletter':
    SEED_PAGES.home.blocks.find((b) => b.blockName === 'acf/yugtechs-newsletter')?.data ?? {},
  'acf/yugtechs-footer': {
    description: SEED_GLOBALS.footerDescription,
    copyright: SEED_GLOBALS.footerCopyright,
    columns: SEED_GLOBALS.footerColumns,
    social_links: SEED_GLOBALS.socialLinks,
  },
};

export const SEED_ALL_BLOCKS: WpBlock[] = Object.entries(SEED_BLOCK_DATA).map(([blockName, data], idx) => ({
  id: `seed-all-${idx}-${blockName.replace(/[^a-z0-9]/gi, '-')}`,
  blockName,
  attrs: {},
  data,
}));
