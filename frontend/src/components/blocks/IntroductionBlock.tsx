import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/MediaImage';
import type { IntroductionData } from '@/types/blocks';

function resolveVideoUrl(video: IntroductionData['video']): string {
  if (!video) return '';
  if (typeof video === 'string') return video.trim();
  if (typeof video === 'object' && typeof video.url === 'string') return video.url.trim();
  return '';
}

export function IntroductionBlock({ data }: { data: IntroductionData }) {
  const videoUrl = resolveVideoUrl(data.video);
  const imageUrl = data.media?.url || '';
  const hasVisual = Boolean(videoUrl || imageUrl);

  return (
    <section className="bg-[#f6f5f1] py-12 text-[#111318] md:py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className={hasVisual ? 'lg:col-span-6' : 'lg:col-span-9'}>
            {data.eyebrow && <Badge className="mb-4">{data.eyebrow}</Badge>}
            {data.heading && (
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                {data.heading}
              </h2>
            )}
            {data.body && (
              <div
                className="wp-prose mt-6 text-base text-[#444a55] sm:text-lg"
                dangerouslySetInnerHTML={{ __html: data.body }}
              />
            )}
            {Array.isArray(data.highlights) && data.highlights.length > 0 && (
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-black/10 pt-6 sm:grid-cols-3">
                {data.highlights.map((item, idx) => (
                  <div key={idx}>
                    <div className="font-display text-2xl font-semibold text-[#111318]">{item.value}</div>
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#555c68]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {data.cta?.url && (
              <div className="mt-8">
                <Button href={data.cta.url} target={data.cta.target} variant="ghost-light">
                  {data.cta.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            )}
          </div>

          {hasVisual && (
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white lg:col-span-6">
              {videoUrl ? (
                <video
                  src={videoUrl}
                  poster={imageUrl || undefined}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-auto w-full object-cover"
                />
              ) : (
                <MediaImage media={data.media} sizes="(max-width: 1024px) 100vw, 50vw" />
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
