import Image from "next/image";
import Container from "@/components/ui/Container";

type Props = {
  title: string;
  text?: string;
  image?: string;
};

/** Dark banner at the top of every inner page. */
export default function PageHero({ title, text, image = "/images/heroes/production.jpg" }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-20 pt-40 text-white md:pb-28 md:pt-48">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden />
      <Container>
        <h1 className="max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">{text}</p>}
      </Container>
    </section>
  );
}
