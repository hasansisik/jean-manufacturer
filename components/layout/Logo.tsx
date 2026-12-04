import Link from "next/link";
import { company } from "@/data/site";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${company.name} home`} className={`text-2xl font-semibold tracking-[0.2em] ${className}`}>
      {company.name}
    </Link>
  );
}
