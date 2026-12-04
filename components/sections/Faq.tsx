import { faqs } from "@/data/site";
import Section from "@/components/ui/Section";

/** Accordion built on native <details> — no client JS required. */
export default function Faq() {
  return (
    <Section tone="stone">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="mb-4 text-sm font-medium text-muted">FAQ</p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">Frequently asked questions</h2>
          <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
            Can’t find your answer? Message us on WhatsApp or send an email.
          </p>
        </div>

        <div className="border-t border-ink lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="relative h-4 w-4 shrink-0" aria-hidden>
                  <span className="absolute left-0 top-1/2 h-px w-4 bg-ink" />
                  <span className="absolute left-1/2 top-0 h-4 w-px bg-ink transition-transform group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
