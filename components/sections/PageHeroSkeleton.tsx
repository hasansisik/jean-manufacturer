import Container from "@/components/ui/Container";

/** Same footprint as PageHero — shown while URL-specific content streams in. */
export default function PageHeroSkeleton() {
  return (
    <section className="bg-ink pb-20 pt-40 md:pb-28 md:pt-48" aria-hidden>
      <Container>
        <div className="h-12 w-2/3 max-w-xl animate-pulse bg-white/10 md:h-16" />
        <div className="mt-6 h-5 w-full max-w-2xl animate-pulse bg-white/10" />
      </Container>
    </section>
  );
}
