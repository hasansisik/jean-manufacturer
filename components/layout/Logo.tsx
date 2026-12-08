import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/site";
import { localizeHref, type Locale } from "@/i18n/config";

export default function Logo({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <Link href={localizeHref("/", locale)} aria-label={company.name} className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/logo.jpg"
        alt={company.name}
        width={128}
        height={81}
        priority
        className="h-9 w-auto object-contain md:h-10"
      />
      <span className="flex h-9 items-center whitespace-nowrap bg-[#00477f] pr-3 text-[11px] font-medium uppercase tracking-wide text-white md:h-10 md:text-xs">
        Istanbul Export Center
      </span>
    </Link>
  );
}
