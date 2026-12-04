import { hero, stats } from "@/data/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import VideoBackground from "@/components/sections/VideoBackground";

export default function HeroVideo() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-white">
      <VideoBackground src={hero.video} poster={hero.poster} />
      <div className="absolute inset-0 bg-black/50" aria-hidden />

      <Container className="relative z-10 pb-24 pt-40 md:pb-16">
        <h1 className="max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">{hero.text}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" variant="light">
            Request a quote
          </Button>
          <Button href="/collections" variant="outline-light">
            View collections
          </Button>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-y-8 border-t border-white/20 pt-8 md:mt-20 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="text-2xl font-medium tracking-tight md:text-3xl">{s.value}</dd>
              <dt className="mt-1 text-sm text-white/60">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
