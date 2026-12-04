import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "outline-light";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-neutral-800",
  secondary: "border border-ink/20 text-ink hover:border-ink",
  light: "bg-white text-ink hover:bg-neutral-200",
  "outline-light": "border border-white/40 text-white hover:border-white",
};

export default function Button({ href, children, variant = "primary", className = "" }: Props) {
  const classes = `inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-medium transition-colors ${variants[variant]} ${className}`;

  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
