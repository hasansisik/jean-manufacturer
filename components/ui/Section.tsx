import type { ReactNode } from "react";
import Container from "@/components/ui/Container";

type Tone = "white" | "stone" | "dark";

type Props = {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
};

const tones: Record<Tone, string> = {
  white: "bg-white text-ink",
  stone: "bg-stone text-ink",
  dark: "bg-ink text-white",
};

/** Single source of vertical section rhythm — every section uses the same padding. */
export default function Section({ children, tone = "white", id, className = "" }: Props) {
  return (
    <section id={id} className={`py-20 md:py-28 ${tones[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
