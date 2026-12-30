import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '@/types/wordpress';

export function Breadcrumbs({ items, theme = 'dark' }: { items: BreadcrumbItem[]; theme?: 'dark' | 'light' }) {
  if (!items || items.length < 2) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.1em]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.href}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 ${theme === 'dark' ? 'text-white/30' : 'text-black/30'}`}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span className={theme === 'dark' ? 'text-[#f5f5f7]' : 'text-[#111318]'}>
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    theme === 'dark' ? 'text-[#9ba1ae] hover:text-white' : 'text-[#555c68] hover:text-[#111318]'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
