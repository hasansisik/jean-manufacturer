import { getDictionary, getLocale } from "@/i18n/server";
import { graph, organizationSchema, websiteSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

/** Organization + WebSite — rendered once in the root layout on every page. */
export default async function SiteSchema() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <JsonLd
      data={graph(
        organizationSchema({ description: t.company.description, productGroups: t.productGroups }),
        websiteSchema(locale, t.meta.description),
      )}
    />
  );
}
