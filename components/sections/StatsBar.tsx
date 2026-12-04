import { stats } from "@/data/site";
import Container from "@/components/ui/Container";

/** Key figures strip used under inner-page heroes. */
export default function StatsBar() {
  return (
    <section className="border-b border-line bg-white">
      <Container>
        <dl className="grid grid-cols-2 gap-y-8 py-12 md:grid-cols-4 md:py-16">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="text-2xl font-medium tracking-tight md:text-3xl">{s.value}</dd>
              <dt className="mt-1 text-sm text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
