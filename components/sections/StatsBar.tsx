import { stats } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import { formatNumber } from "@/i18n/config";
import Container from "@/components/ui/Container";

/** Key figures strip used under inner-page heroes. */
export default async function StatsBar() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <section className="border-b border-line bg-white">
      <Container>
        <dl className="grid grid-cols-2 gap-y-8 py-12 md:grid-cols-3 md:py-16">
          {stats.map((s) => (
            <div key={s.key}>
              <dd className="text-2xl font-medium tracking-tight md:text-3xl">
                {formatNumber(s.value, locale)}
                {s.suffix}
              </dd>
              <dt className="mt-1 text-sm text-muted">{t.stats[s.key]}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
