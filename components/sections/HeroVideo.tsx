import { hero, stats } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import { formatNumber } from "@/i18n/config";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import VideoBackground from "@/components/sections/VideoBackground";

export default async function HeroVideo() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <section className="relative isolate flex min-h-[70svh] flex-col justify-end overflow-hidden bg-ink text-white">
      <VideoBackground
        sources={hero.videos}
        poster={hero.poster}
        pauseLabel={t.common.pauseVideo}
        playLabel={t.common.playVideo}
      />
      <div className="absolute inset-0 bg-black/50" aria-hidden />

      <Container className="relative z-10 pb-16 pt-32 md:pb-10">
        <h1 className="max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
          {t.hero.title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">{t.hero.text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" variant="light">
            {t.common.requestQuote}
          </Button>
          <Button href="/collections" variant="outline-light">
            {t.common.viewCollections}
          </Button>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-y-8 border-t border-white/20 pt-6 md:mt-14 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.key}>
              <dd className="text-2xl font-medium tracking-tight md:text-3xl">
                {formatNumber(s.value, locale)}
                {s.suffix}
              </dd>
              <dt className="mt-1 text-sm text-white/60">{t.stats[s.key]}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
