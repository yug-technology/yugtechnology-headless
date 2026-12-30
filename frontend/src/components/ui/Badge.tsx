import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'cobalt' | 'mint' | 'dark' | 'light';
  className?: string;
}

export function Badge({ children, variant = 'cobalt', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em]',
        variant === 'cobalt' && 'bg-[#4f7cff]/12 text-[#4f7cff] ring-1 ring-inset ring-[#4f7cff]/25',
        variant === 'mint' && 'bg-[#18d6a4]/12 text-[#18d6a4] ring-1 ring-inset ring-[#18d6a4]/25',
        variant === 'dark' && 'bg-white/8 text-[#f5f5f7] ring-1 ring-inset ring-white/12',
        variant === 'light' && 'bg-[#111318]/6 text-[#111318] ring-1 ring-inset ring-[#111318]/12',
        className,
      )}
    >
      {children}
    </span>
  );
}
