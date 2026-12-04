import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-ink pb-20 pt-40 text-white">
      <Container>
        <p className="text-sm text-white/60">404</p>
        <h1 className="mt-4 text-4xl font-medium tracking-tight md:text-6xl">Page not found</h1>
        <p className="mt-6 text-white/70">The page you’re looking for has moved or no longer exists.</p>
        <div className="mt-10">
          <Button href="/" variant="light">
            Back to home
          </Button>
        </div>
      </Container>
    </section>
  );
}
