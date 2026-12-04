import { contact, company } from "@/data/site";

const items = [
  { label: "Address", value: `${contact.address}, ${contact.city}` },
  { label: "Phone", value: contact.phone, href: contact.phoneHref },
  { label: "WhatsApp", value: contact.whatsapp, href: contact.whatsappHref },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Fax", value: contact.fax },
];

export default function ContactInfo() {
  return (
    <div>
      <h2 className="text-2xl font-medium tracking-tight">Contact details</h2>
      <p className="mt-3 text-muted">{company.legalName} — manufacturing plant in Istanbul.</p>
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
