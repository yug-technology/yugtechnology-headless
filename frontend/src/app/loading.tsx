import { LoadingSkeleton } from '@/components/ui/StateViews';

export default function Loading() {
  return (
    <div className="bg-[#0a0b0e] py-28">
      <LoadingSkeleton label="Loading page…" />
    </div>
  );
}
