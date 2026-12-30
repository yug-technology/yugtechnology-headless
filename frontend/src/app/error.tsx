'use client';

import { Container } from '@/components/ui/Container';
import { ErrorState } from '@/components/ui/StateViews';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="bg-[#0a0b0e] py-28">
      <Container>
        <ErrorState onRetry={reset} />
      </Container>
    </section>
  );
}
