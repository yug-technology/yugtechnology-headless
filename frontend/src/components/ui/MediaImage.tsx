import Image from 'next/image';
import type { MediaObject } from '@/types/wordpress';
import { cn } from '@/utils/cn';

interface MediaImageProps {
  media?: MediaObject | null;
  altFallback?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
}

export function MediaImage({
  media,
  altFallback = '',
  className,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  fill = false,
}: MediaImageProps) {
  if (!media?.url) return null;

  if (fill) {
    return (
      <Image
        src={media.url}
        alt={media.alt || altFallback}
        fill
        priority={priority}
        sizes={sizes}
        className={cn('object-cover', className)}
      />
    );
  }

  return (
    <Image
      src={media.url}
      alt={media.alt || altFallback}
      width={media.width || 1200}
      height={media.height || 800}
      priority={priority}
      sizes={sizes}
      className={cn('h-auto w-full object-cover', className)}
    />
  );
}
