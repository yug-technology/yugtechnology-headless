'use client';

import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { dismissAnnouncement } from '@/store/slices/uiSlice';
import type { LinkObject } from '@/types/wordpress';

interface AnnouncementBarProps {
  enabled?: boolean;
  message?: string;
  link?: LinkObject | null;
  dismissible?: boolean;
}

export function AnnouncementBar({
  enabled = false,
  message = '',
  link,
  dismissible = true,
}: AnnouncementBarProps) {
  const dispatch = useAppDispatch();
  const dismissed = useAppSelector((s) => s.ui.announcementDismissed);

  if (!enabled || !message || dismissed) return null;

  return (
    <div className="relative z-50 border-b border-white/10 bg-[#0a0b0e] text-[#f5f5f7]">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-10 py-2.5 text-center text-[9px] sm:text-[12px]">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#18d6a4]" aria-hidden="true" />
        <p className="text-[#d6d9e0]">{message}</p>
        {link?.url && (
          <Link
            href={link.url}
            target={link.target || undefined}
            className="inline-flex shrink-0 items-center gap-1 font-medium text-[#4f7cff] transition-colors hover:text-[#789aff]"
          >
            {link.title || 'Learn more'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
        {dismissible && (
          <button
            type="button"
            onClick={() => dispatch(dismissAnnouncement())}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#9ba1ae] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
