import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import { StoreProvider } from '@/store/StoreProvider';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { getGlobals } from '@/services/wpServer';
import { buildOrganizationSchema, buildWebsiteSchema } from '@/lib/schema';
import { env } from '@/lib/env';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: 'YugTechs — Headless WordPress & Next.js Digital Agency',
    template: '%s | YugTechs',
  },
  description:
    'YugTechs builds custom WordPress themes, ACF Pro & Gutenberg blocks, Headless CMS platforms, Webflow, Shopify, MERN, and Next.js web applications.',
  icons: {
    icon: '/yugtechs-favicon.png',
    shortcut: '/yugtechs-favicon.png',
    apple: '/yugtechs-favicon.png',
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const globals = await getGlobals();

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[#0a0b0e] text-[#f5f5f7] antialiased">
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebsiteSchema()} />
        <StoreProvider>
          <SmoothScrollProvider>
            <AnnouncementBar
              enabled={globals?.announcement?.enabled ?? false}
              message={globals?.announcement?.message ?? ''}
              link={globals?.announcement?.link ?? null}
            />
            <Header globals={globals} />
            <main id="main-content" className="min-h-[60vh]">
              {children}
            </main>
            <Footer globals={globals} />
          </SmoothScrollProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
