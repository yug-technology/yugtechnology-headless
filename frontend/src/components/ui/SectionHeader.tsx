import { cn } from '@/utils/cn';
import { Badge } from './Badge';

interface SectionHeaderProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  theme = 'light',
  align = 'left',
  className,
}: SectionHeaderProps) {
  if (!eyebrow && !heading && !subheading) return null;

  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <Badge variant={theme === 'dark' ? 'dark' : 'cobalt'} className="mb-4">
          {eyebrow}
        </Badge>
      )}
      {heading && (
        <h2
          className={cn(
            'text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl',
            theme === 'dark' ? 'text-[#f5f5f7]' : 'text-[#111318]',
          )}
        >
          {heading}
        </h2>
      )}
      {subheading && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            theme === 'dark' ? 'text-[#9ba1ae]' : 'text-[#555c68]',
          )}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
