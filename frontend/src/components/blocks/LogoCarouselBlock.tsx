import { Container } from '@/components/ui/Container';
import { MediaImage } from '@/components/ui/MediaImage';
import type { LogoCarouselData } from '@/types/blocks';

export function LogoCarouselBlock({ data }: { data: LogoCarouselData }) {
  const logos = Array.isArray(data.logos) ? data.logos : [];
  if (logos.length === 0) return null;

  const duration = data.marquee_speed ? `${data.marquee_speed}s` : '32s';
  const duplicated = [...logos, ...logos];

  return (
    <section className="overflow-hidden border-y border-black/8 bg-[#f6f5f1] py-12 text-[#111318]">
      <Container>
        {data.heading && (
          <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.16em] text-[#555c68]">
            {data.heading}
          </p>
        )}
      </Container>

      <div
        className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
        style={{ ['--marquee-duration' as string]: duration }}
      >
        <div className="animate-marquee items-center gap-14 pr-14">
          {duplicated.map((item, idx) => {
            const content = item.logo?.url ? (
              <MediaImage
                media={item.logo}
                altFallback={item.name}
                className="h-8 w-auto object-contain opacity-65 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                sizes="160px"
              />
            ) : (
              <span className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-[#555c68] transition-colors hover:text-[#111318]">
                {item.name}
              </span>
            );

            return item.url ? (
              <a
                key={`${item.name}-${idx}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                {content}
              </a>
            ) : (
              <div key={`${item.name}-${idx}`} className="shrink-0">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
