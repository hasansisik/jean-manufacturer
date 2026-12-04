import Link from "next/link";
import { company } from "@/data/site";
import { localizeHref, type Locale } from "@/i18n/config";

export default function Logo({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <Link
      href={localizeHref("/", locale)}
      aria-label={company.name}
      className={`text-2xl font-semibold tracking-[0.2em] ${className}`}
    >
      {company.name}
    </Link>
  );
}
