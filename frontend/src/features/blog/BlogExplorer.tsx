'use client';

import Link from 'next/link';
import { Clock, Search } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { setBlogCategory, setBlogQuery } from '@/store/slices/searchSlice';
import { useDebounce } from '@/hooks/useDebounce';
import { useGetPostsQuery } from '@/services/wpApi';
import { MediaImage } from '@/components/ui/MediaImage';
import { EmptyState, LoadingSkeleton } from '@/components/ui/StateViews';
import { formatDate } from '@/utils/formatDate';
import type { PostsListResponse } from '@/types/content';

export function BlogExplorer({ initialData }: { initialData: PostsListResponse | null }) {
  const dispatch = useAppDispatch();
  const { blogQuery, blogCategory } = useAppSelector((s) => s.search);
  const debouncedQuery = useDebounce(blogQuery, 300);

  const { data, isFetching } = useGetPostsQuery(
    { category: blogCategory || undefined, search: debouncedQuery || undefined },
    { skip: !initialData && !blogCategory && !debouncedQuery },
  );

  const resolved = data ?? initialData;
  const posts = resolved?.items ?? [];
  const categories = resolved?.categories ?? [];

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-black/10 bg-white p-5 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555c68]" />
          <input
            type="search"
            value={blogQuery}
            onChange={(e) => dispatch(setBlogQuery(e.target.value))}
            placeholder="Search articles…"
            aria-label="Search blog articles"
            className="w-full rounded-full border border-black/12 bg-[#f6f5f1] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#4f7cff]"
          />
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => dispatch(setBlogCategory(''))}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                !blogCategory ? 'bg-[#4f7cff] text-white' : 'bg-[#f6f5f1] text-[#111318]'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => dispatch(setBlogCategory(cat.slug))}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                  blogCategory === cat.slug ? 'bg-[#4f7cff] text-white' : 'bg-[#f6f5f1] text-[#111318]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {isFetching && posts.length === 0 ? (
        <LoadingSkeleton label="Loading articles…" />
      ) : posts.length === 0 ? (
        <EmptyState
          title="No articles published yet"
          description="Connect your headless WordPress CMS and publish blog posts to populate Insights."
          actionLabel="Back to Home"
          actionHref="/"
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                    {post.readingTime} min
                  </span>
                </div>
                <h2 className="text-xl font-semibold tracking-tight group-hover:text-[#4f7cff]">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-[#555c68]">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
