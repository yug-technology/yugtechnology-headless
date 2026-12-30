import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import type { AnnouncementBarData } from '@/types/blocks';

export function AnnouncementBarBlock({ data }: { data: AnnouncementBarData }) {
  return (
    <AnnouncementBar
      enabled={data.enabled ?? Boolean(data.message)}
      message={data.message}
      link={data.link}
      dismissible={data.dismissible ?? true}
    />
  );
}
