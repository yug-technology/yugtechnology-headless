import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/MediaImage';
import { formatDate } from '@/utils/formatDate';
import type { BlogGridData } from '@/types/blocks';

export function BlogGridBlock({ data }: { data: BlogGridData }) {
  const posts = Array.isArray(data.posts) ? data.posts : [];

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader eyebrow={data.eyebrow} heading={data.heading} subheading={data.subheading} />
          {data.show_view_all !== false && (
            <Button href="/blog" variant="ghost-light">
              All Insights
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(17,19,24,0.07)]"
            >
              <div className="relative aspect-[16/10] bg-[#12141a]">
                {post.featuredImage?.url && (
                  <MediaImage
                    media={post.featuredImage}
                    fill
                    className="transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#555c68]">
                  <span>{formatDate(post.date)}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {post.readingTime} min read
                  </span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight group-hover:text-[#4f7cff] transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#555c68]">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
