import { contact } from "@/data/site";
import { getDictionary } from "@/i18n/server";
import LocalLink from "@/components/ui/LocalLink";

/** Sticky bottom bar on mobile: WhatsApp · Quote · Call. */
export default async function MobileActionBar() {
  const t = await getDictionary();
  const item = "flex h-14 items-center justify-center text-sm font-medium";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white text-ink lg:hidden">
      <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={item}>
        {t.common.whatsapp}
      </a>
      <LocalLink href="/contact" className={`${item} bg-ink text-white`}>
        {t.common.getQuote}
      </LocalLink>
      <a href={contact.phoneHref} className={item}>
        {t.common.call}
      </a>
    </div>
  );
}
