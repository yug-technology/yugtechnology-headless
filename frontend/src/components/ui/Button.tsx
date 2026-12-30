import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  target?: string;
  variant?: 'primary' | 'secondary' | 'ghost-dark' | 'ghost-light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function Button({
  children,
  href,
  target,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f7cff] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
    size === 'sm' && 'px-4 py-2 text-xs',
    size === 'md' && 'px-6 py-3 text-sm',
    size === 'lg' && 'px-8 py-3.5 text-base',
    variant === 'primary' &&
      'bg-[#4f7cff] text-white shadow-[0_8px_30px_rgba(79,124,255,0.28)] hover:bg-[#648dff] hover:-translate-y-0.5',
    variant === 'secondary' &&
      'bg-white text-[#111318] ring-1 ring-inset ring-black/10 hover:bg-[#f0efe9] hover:-translate-y-0.5',
    variant === 'ghost-dark' &&
      'bg-white/6 text-[#f5f5f7] ring-1 ring-inset ring-white/14 hover:bg-white/12',
    variant === 'ghost-light' &&
      'bg-black/4 text-[#111318] ring-1 ring-inset ring-black/12 hover:bg-black/8',
    className,
  );

  if (href) {
    const isExternal = href.startsWith('http');
    if (isExternal) {
      return (
        <a
          href={href}
          target={target || '_blank'}
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} target={target || undefined} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
