import type { TocItem } from '@/utils/toc';

export function TableOfContents({ items }: { items: TocItem[] }) {
  if (!items || items.length === 0) return null;

  return (
    <aside className="rounded-2xl border border-black/10 bg-white p-6" aria-label="Table of contents">
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#555c68]">
        On this page
      </h2>
      <ul className="mt-4 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.id} className={item.level === 3 ? 'pl-4' : ''}>
            <a
              href={`#${item.id}`}
              className="text-[#444a55] transition-colors hover:text-[#4f7cff]"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
