import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MediaImage } from '@/components/ui/MediaImage';
import type { TeamMembersData } from '@/types/blocks';

export function TeamMembersBlock({ data }: { data: TeamMembersData }) {
  const members = Array.isArray(data.members) ? data.members : [];

  return (
    <section className="bg-[#f6f5f1] py-20 text-[#111318] sm:py-28">
      <Container>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} subheading={data.subheading} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member, idx) => (
            <article key={`${member.name}-${idx}`} className="overflow-hidden rounded-2xl border border-black/10 bg-white">
              <div className="relative aspect-[4/5] bg-[#e9e7e0]">
                {member.photo?.url && (
                  <MediaImage media={member.photo} fill sizes="(max-width: 768px) 100vw, 25vw" />
                )}
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.1em] text-[#4f7cff]">
                  {member.role}
                </p>
                {member.bio && <p className="mt-2.5 text-sm leading-relaxed text-[#555c68]">{member.bio}</p>}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
