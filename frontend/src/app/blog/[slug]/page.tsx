import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Clock } from 'lucide-react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { MediaImage } from '@/components/ui/MediaImage';
import { TableOfContents } from '@/features/blog/TableOfContents';
import { ShareButtons } from '@/features/blog/ShareButtons';
import { getPostBySlug } from '@/services/wpServer';
import { mapRankMathToMetadata } from '@/lib/seo';
import { buildArticleSchema, buildBreadcrumbSchema } from '@/lib/schema';
import { extractTocAndInjectIds } from '@/utils/toc';
import { formatDate } from '@/utils/formatDate';
import { env } from '@/lib/env';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return mapRankMathToMetadata(post?.seo, {
    title: post ? `${post.title} | YugTechs Blog` : 'Article | YugTechs',
    description: post?.excerpt || '',
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { html, toc } = extractTocAndInjectIds(post.content || '');
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: post.title, href: `/blog/${post.slug}` },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(crumbs)} />
      <JsonLd data={buildArticleSchema(post)} />

      <article className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
        <Container>
          <Breadcrumbs items={crumbs} theme="light" />
          <header className="max-w-4xl">
            <div className="mb-4 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.12em] text-[#555c68]">
              <span>{formatDate(post.date)}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTime} min read
              </span>
              <span>By {post.author.name}</span>
            </div>
            <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {post.title}
            </h1>
          </header>

          {post.featuredImage?.url && (
            <div className="mt-10 overflow-hidden rounded-2xl border border-black/10 bg-white">
              <MediaImage media={post.featuredImage} priority sizes="(max-width: 1024px) 100vw, 1200px" />
            </div>
          )}

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="wp-prose text-[#2a2f3a]" dangerouslySetInnerHTML={{ __html: html }} />
              <div className="mt-12 border-t border-black/10 pt-6">
                <ShareButtons title={post.title} url={`${env.siteUrl}/blog/${post.slug}`} />
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <TableOfContents items={toc} />
              </div>
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
