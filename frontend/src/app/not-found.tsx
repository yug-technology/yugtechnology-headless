import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function NotFound() {
  return (
    <section className="bg-[#0a0b0e] py-32 text-center text-[#f5f5f7]">
      <Container size="narrow">
        <Badge variant="dark" className="mb-5">
          404 · Not Found
        </Badge>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          This route does not exist.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[#9ba1ae]">
          The page may have moved or has not been published in WordPress yet.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button href="/">Back to Home</Button>
          <Button href="/contact" variant="ghost-dark">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
