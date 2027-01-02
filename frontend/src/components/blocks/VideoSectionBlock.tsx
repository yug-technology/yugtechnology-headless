'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MediaImage } from '@/components/ui/MediaImage';
import type { VideoSectionData } from '@/types/blocks';

export function VideoSectionBlock({ data }: { data: VideoSectionData }) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="bg-[#0a0b0e] py-12 text-[#f5f5f7] md:py-20">
      <Container>
        <SectionHeader
          eyebrow={data.eyebrow}
          heading={data.heading}
          theme="dark"
          align="center"
          className="mb-12"
        />

        <div className="relative mx-auto aspect-video max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#12141a]">
          {playing && data.video_url ? (
            data.video_type === 'mp4' ? (
              <video src={data.video_url} controls autoPlay loop className="h-full w-full object-cover" />
            ) : (
              <iframe
                src={data.video_url}
                title={data.heading || 'Video presentation'}
                allow="autoplay; fullscreen; picture-in-picture"
                className="h-full w-full"
              />
            )
          ) : (
            <>
              {data.poster_image?.url && (
                <MediaImage media={data.poster_image} fill sizes="(max-width: 1024px) 100vw, 1024px" />
              )}
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play video"
                className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors hover:bg-black/45 cursor-pointer"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#4f7cff] text-white shadow-[0_12px_40px_rgba(79,124,255,0.5)]">
                  <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
                </span>
              </button>
            </>
          )}
        </div>
        {data.caption && (
          <p className="mt-4 text-center font-mono text-xs text-[#9ba1ae]">{data.caption}</p>
        )}
      </Container>
    </section>
  );
}
