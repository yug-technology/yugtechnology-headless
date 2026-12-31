import { Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MediaImage } from '@/components/ui/MediaImage';
import type { ImageAndContentData } from '@/types/blocks';

export function ImageAndContentBlock({ data }: { data: ImageAndContentData }) {
  const imageLeft = data.image_position === 'left';

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className={`lg:col-span-6 ${imageLeft ? 'lg:order-2' : ''}`}>
            {data.eyebrow && <Badge className="mb-4">{data.eyebrow}</Badge>}
            {data.heading && (
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{data.heading}</h2>
            )}
            {data.content && (
              <div
                className="wp-prose mt-5 text-base text-[#444a55]"
                dangerouslySetInnerHTML={{ __html: data.content }}
              />
            )}
            {Array.isArray(data.checklist) && data.checklist.length > 0 && (
              <ul className="mt-6 space-y-2.5 text-sm">
                {data.checklist.map((entry, idx) => {
                  const text = typeof entry === 'string' ? entry : entry.item;
                  return (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4f7cff]" aria-hidden="true" />
                      <span>{text}</span>
                    </li>
                  );
                })}
              </ul>
            )}
            {data.cta?.url && (
              <div className="mt-8">
                <Button href={data.cta.url}>{data.cta.title}</Button>
              </div>
            )}
          </div>

          {data.image?.url && (
            <div
              className={`overflow-hidden rounded-2xl border border-black/10 bg-white lg:col-span-6 ${
                imageLeft ? 'lg:order-1' : ''
              }`}
            >
              <MediaImage media={data.image} sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
