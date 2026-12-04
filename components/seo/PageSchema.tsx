import { getDictionary, getLocale } from "@/i18n/server";
import { breadcrumbSchema, faqSchema, graph, itemListSchema, webPageSchema, type Crumb } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

type Props = {
  /** Path without locale, e.g. "/about". */
  path: string;
  title: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  image?: string;
  /** Breadcrumb trail after "Home". Omit on the home page. */
  crumbs?: Crumb[];
  /** Visible FAQ on the page → FAQPage rich result. */
  faqs?: { q: string; a: string }[];
  /** Listed items (collections, posts) → ItemList. */
  items?: { name: string; path: string }[];
};

/** Per-page structured data: WebPage + BreadcrumbList (+ FAQPage / ItemList). */
export default async function PageSchema({ path, title, description, type, image, crumbs, faqs, items }: Props) {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const nodes = [webPageSchema({ locale, path, title, description, type, image })];
  if (crumbs?.length) nodes.push(breadcrumbSchema(locale, [{ name: t.nav.home, path: "/" }, ...crumbs]));
  if (faqs?.length) nodes.push(faqSchema(faqs));
  if (items?.length) nodes.push(itemListSchema(locale, items));
  return <JsonLd data={graph(...nodes)} />;
}
