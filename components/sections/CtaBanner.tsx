import { contact } from "@/data/site";
import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

type Props = {
  title?: string;
  text?: string;
};

export default async function CtaBanner({ title, text }: Props) {
  const t = await getDictionary();

  return (
    <Section tone="dark" className="border-b border-white/10">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">{title ?? t.cta.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">{text ?? t.cta.text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" variant="light">
            {t.common.getQuote}
          </Button>
          <Button href={contact.whatsappHref} variant="outline-light">
            {t.common.whatsapp}
          </Button>
        </div>
      </div>
    </Section>
  );
}
