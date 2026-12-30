'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { hydrateFilters, resetFilters, setCategory, setTechnology } from '@/store/slices/portfolioFilterSlice';
import { useGetProjectsQuery } from '@/services/wpApi';
import { Badge } from '@/components/ui/Badge';
import { MediaImage } from '@/components/ui/MediaImage';
import { EmptyState, LoadingSkeleton } from '@/components/ui/StateViews';
import type { ProjectsListResponse } from '@/types/content';

export function PortfolioExplorer({ initialData }: { initialData: ProjectsListResponse | null }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const { category, technology, search, page } = useAppSelector((s) => s.portfolioFilter);

  useEffect(() => {
    dispatch(
      hydrateFilters({
        category: searchParams.get('category') ?? '',
        technology: searchParams.get('technology') ?? '',
        search: searchParams.get('search') ?? '',
        page: Number(searchParams.get('page') ?? 1) || 1,
      }),
    );
  }, [dispatch, searchParams]);

  const { data, isFetching } = useGetProjectsQuery(
    { category: category || undefined, technology: technology || undefined, search: search || undefined, page },
    { skip: !initialData && !category && !technology && !search },
  );

  const resolved = data ?? initialData;
  const items = resolved?.items ?? [];
  const categories = resolved?.facets?.categories ?? [];
  const technologies = resolved?.facets?.technologies ?? [];

  const updateUrl = (next: { category?: string; technology?: string }) => {
    const sp = new URLSearchParams(searchParams.toString());
    if (next.category !== undefined) {
      if (next.category) sp.set('category', next.category);
      else sp.delete('category');
    }
    if (next.technology !== undefined) {
      if (next.technology) sp.set('technology', next.technology);
      else sp.delete('technology');
    }
    sp.delete('page');
    const qs = sp.toString();
    router.replace(qs ? `/portfolio?${qs}` : '/portfolio', { scroll: false });
  };

  return (
    <div>
      {(categories.length > 0 || technologies.length > 0) && (
        <div className="mb-10 flex flex-col gap-5 rounded-2xl border border-black/10 bg-white p-6">
          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#555c68]">
                Category:
              </span>
              <button
                type="button"
                onClick={() => {
                  dispatch(setCategory(''));
                  updateUrl({ category: '' });
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  !category ? 'bg-[#4f7cff] text-white' : 'bg-[#f6f5f1] text-[#111318] hover:bg-black/10'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    dispatch(setCategory(cat.slug));
                    updateUrl({ category: cat.slug });
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    category === cat.slug
                      ? 'bg-[#4f7cff] text-white'
                      : 'bg-[#f6f5f1] text-[#111318] hover:bg-black/10'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          {technologies.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#555c68]">
                Tech:
              </span>
              {technologies.map((tech) => (
                <button
                  key={tech.slug}
                  type="button"
                  onClick={() => {
                    const next = technology === tech.slug ? '' : tech.slug;
                    dispatch(setTechnology(next));
                    updateUrl({ technology: next });
                  }}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    technology === tech.slug
                      ? 'bg-[#0a0b0e] text-white'
                      : 'border border-black/12 bg-white text-[#555c68] hover:border-black/30'
                  }`}
                >
                  {tech.name}
                </button>
              ))}
              {(category || technology) && (
                <button
                  type="button"
                  onClick={() => {
                    dispatch(resetFilters());
                    router.replace('/portfolio', { scroll: false });
                  }}
                  className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#4f7cff] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {isFetching && items.length === 0 ? (
        <LoadingSkeleton label="Loading projects…" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No portfolio projects found"
          description="Connect your headless WordPress instance and publish Project CPT entries to populate the portfolio grid."
          actionLabel="Start a Project"
          actionHref="/contact"
        />
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {items.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.slug}`}
              className="group overflow-hidden rounded-2xl border border-black/10 bg-white transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(17,19,24,0.08)]"
            >
              <div className="relative aspect-[16/10] bg-[#12141a]">
                {project.featuredImage?.url && (
                  <MediaImage
                    media={project.featuredImage}
                    fill
                    className="transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
              </div>
              <div className="p-6 sm:p-7">
                <div className="mb-3 flex flex-wrap gap-2">
                  {project.categories?.map((cat) => (
                    <Badge key={cat.slug} variant="light">
                      {cat.name}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-semibold tracking-tight">{project.title}</h2>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#4f7cff]" />
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-[#555c68]">{project.shortDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {!resolved && (
        <div className="sr-only">
          <Search />
        </div>
      )}
    </div>
  );
}
