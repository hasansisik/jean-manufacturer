import Link from "next/link";
import { contact } from "@/data/site";

/** Sticky bottom bar on mobile: WhatsApp · Quote · Call. */
export default function MobileActionBar() {
  const item = "flex h-14 items-center justify-center text-sm font-medium";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white text-ink lg:hidden">
      <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={item}>
        WhatsApp
      </a>
      <Link href="/contact" className={`${item} bg-ink text-white`}>
        Get a quote
      </Link>
      <a href={contact.phoneHref} className={item}>
        Call
      </a>
    </div>
  );
}
