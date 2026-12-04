import { contact, company } from "@/data/site";
import { getDictionary } from "@/i18n/server";

export default async function ContactInfo() {
  const t = await getDictionary();
  const items = [
    { label: t.contactInfo.address, value: `${contact.address}, ${contact.city}` },
    { label: t.contactInfo.phone, value: contact.phone, href: contact.phoneHref },
    { label: t.contactInfo.whatsapp, value: contact.whatsapp, href: contact.whatsappHref },
    { label: t.contactInfo.email, value: contact.email, href: `mailto:${contact.email}` },
    { label: t.contactInfo.fax, value: contact.fax },
  ];

  return (
    <div>
      <h2 className="text-2xl font-medium tracking-tight">{t.contactInfo.title}</h2>
      <p className="mt-3 text-muted">
        {company.legalName} — {t.contactInfo.plant}
      </p>
      <dl className="mt-8 border-t border-ink">
        {items.map((i) => (
          <div key={i.label} className="border-b border-line py-4">
            <dt className="text-sm text-muted">{i.label}</dt>
            <dd className="mt-1">
              {i.href ? (
                <a
                  href={i.href}
                  target={i.href.startsWith("http") ? "_blank" : undefined}
                  rel={i.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="break-words underline-offset-4 hover:underline"
                >
                  {i.value}
                </a>
              ) : (
                i.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
