import { AlertTriangle, Inbox, Loader2 } from 'lucide-react';
import { Button } from './Button';

export function LoadingSkeleton({ label = 'Loading content…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-center" role="status" aria-live="polite">
      <Loader2 className="h-6 w-6 animate-spin text-[#4f7cff]" aria-hidden="true" />
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9ba1ae]">{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  theme = 'light',
}: {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  theme?: 'dark' | 'light';
}) {
  return (
    <div
      className={`mx-auto max-w-xl rounded-2xl border p-10 text-center ${
        theme === 'dark'
          ? 'border-white/10 bg-[#12141a] text-[#f5f5f7]'
          : 'border-black/10 bg-white text-[#111318]'
      }`}
    >
      <Inbox className="mx-auto mb-4 h-8 w-8 text-[#4f7cff]" aria-hidden="true" />
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className={`mt-2 text-sm leading-relaxed ${theme === 'dark' ? 'text-[#9ba1ae]' : 'text-[#555c68]'}`}>
        {description}
      </p>
      {actionLabel && actionHref && (
        <div className="mt-6">
          <Button href={actionHref} size="sm">
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load content',
  description = 'Please verify the WordPress REST API connection and try again.',
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-xl rounded-2xl border border-amber-500/25 bg-amber-500/8 p-10 text-center text-[#f5f5f7]"
    >
      <AlertTriangle className="mx-auto mb-4 h-8 w-8 text-amber-400" aria-hidden="true" />
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#9ba1ae]">{description}</p>
      {onRetry && (
        <div className="mt-6">
          <Button onClick={onRetry} size="sm">
            Retry
          </Button>
        </div>
      )}
    </div>
  );
}
