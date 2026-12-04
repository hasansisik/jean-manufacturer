import type { ReactNode } from "react";
import { company, contact, navigation } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import Container from "@/components/ui/Container";
import LocalLink from "@/components/ui/LocalLink";
import Logo from "@/components/layout/Logo";

export default async function Footer() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <footer className="bg-ink pb-16 text-white lg:pb-0">
      <Container className="grid gap-12 py-20 md:grid-cols-2 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo locale={locale} />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">{t.company.description}</p>
        </div>

        <FooterColumn title={t.footer.company} className="lg:col-span-2">
          {navigation.map((item) => (
            <li key={item.key}>
              <LocalLink href={item.href} className="text-white/60 transition-colors hover:text-white">
                {t.nav[item.key]}
              </LocalLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={t.footer.products} className="lg:col-span-2">
          {t.productGroups.map((p) => (
            <li key={p}>
              <LocalLink href="/collections" className="text-white/60 transition-colors hover:text-white">
                {p}
              </LocalLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={t.footer.contact} className="lg:col-span-4">
          <li className="text-white/60">
            {contact.address}
            <br />
            {contact.city}
          </li>
          <li>
            <a href={contact.phoneHref} className="text-white/60 transition-colors hover:text-white">
              {t.footer.phonePrefix} {contact.phone}
            </a>
          </li>
          <li>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 transition-colors hover:text-white"
            >
              {t.common.whatsapp} {contact.whatsapp}
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="text-white/60 transition-colors hover:text-white">
              {contact.email}
            </a>
          </li>
        </FooterColumn>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-white/40 md:flex-row md:justify-between">
          <p>
            © <CopyrightYear /> {company.legalName}
          </p>
          <p>{t.company.tagline}</p>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h3 className="text-sm font-medium">{title}</h3>
      <ul className="mt-6 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}
