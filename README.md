# YugTechs — Headless WordPress & Next.js Digital Agency Website

A decoupled monorepo architecture combining **WordPress** (ACF Pro Blocks, CPTs, Taxonomies, Rank Math SEO, custom REST API) with **Next.js App Router** (TypeScript, Tailwind CSS, Redux Toolkit + RTK Query, GSAP + ScrollTrigger, Lenis, Framer Motion).

## Repository Structure

```text
yug-technolgy/
├── wordpress/wp-content/themes/yugtechs/   # Custom headless WordPress theme (23 ACF blocks, Local JSON, REST API)
└── frontend/                               # Next.js App Router frontend
```

## Quick Start

### 1. WordPress Backend
1. Install WordPress (6.5+), **ACF Pro**, and **Rank Math SEO**.
2. Copy `wordpress/wp-content/themes/yugtechs` into your WordPress `wp-content/themes/` directory and activate it.
3. Add constants to `wp-config.php`:
   ```php
   define( 'YUGTECHS_FRONTEND_URL', 'http://localhost:3000' );
   define( 'YUGTECHS_REVALIDATE_URL', 'http://localhost:3000/api/revalidate' );
   define( 'YUGTECHS_REVALIDATE_SECRET', 'your-secret' );
   ```
4. Sync ACF Local JSON field groups under **ACF → Field Groups** and configure **YugTechs Globals**.

### 2. Next.js Frontend
```bash
cd frontend
cp .env.example .env.local
# Update NEXT_PUBLIC_WP_API_URL to your WordPress base URL
npm install
npm run dev
```

## Verification Commands
```bash
cd frontend
npm run typecheck
npm run build
```
