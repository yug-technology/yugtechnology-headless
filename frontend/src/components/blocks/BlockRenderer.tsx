import type { WpBlock } from '@/types/wordpress';
import { BLOCK_REGISTRY } from './index';

export function BlockRenderer({ blocks }: { blocks: WpBlock[] }) {
  if (!blocks || blocks.length === 0) return null;

  return (
    <>
      {blocks.map((block) => {
        const Component = BLOCK_REGISTRY[block.blockName];

        if (!Component) {
          // Graceful fallback for unknown or unregistered blocks (never breaks page rendering).
          if (process.env.NODE_ENV === 'development') {
            return (
              <div
                key={block.id}
                className="mx-auto my-4 max-w-4xl rounded-xl border border-dashed border-amber-500/40 bg-amber-500/5 px-6 py-4 font-mono text-xs text-amber-300"
              >
                Unregistered block: <strong>{block.blockName}</strong>
              </div>
            );
          }
          return null;
        }

        return (
          <div
            key={block.id}
            id={block.attrs?.anchor || undefined}
            className={block.attrs?.className || undefined}
          >
            <Component data={block.data ?? {}} />
          </div>
        );
      })}
    </>
  );
}
