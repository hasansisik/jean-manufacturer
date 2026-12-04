import { contact } from "@/data/site";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

type Props = {
  title?: string;
  text?: string;
};

export default function CtaBanner({
  title = "Ready to launch your denim line?",
  text = "Send your designs and quantities — we’ll get back to you with a quote.",
}: Props) {
  return (
    <Section tone="dark" className="border-b border-white/10">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" variant="light">
            Get a quote
          </Button>
          <Button href={contact.whatsappHref} variant="outline-light">
            WhatsApp
          </Button>
        </div>
      </div>
    </Section>
  );
}
