import en from "@/i18n/dictionaries/en";
import { company, contact, stats } from "@/data/site";
import { localeNames, locales, localizeHref } from "@/i18n/config";
import { fetchCategoriesIn, fetchPostsIn } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

/**
 * /llms.txt — a plain-language description for AI assistants (ChatGPT, Claude,
 * Perplexity…). Only verified facts from the site; blog posts come from the DB.
 */
export async function GET() {
  const [posts, categories] = await Promise.all([fetchPostsIn("en"), fetchCategoriesIn("en")]);
  const statLine = stats.map((s) => `${s.value.toLocaleString("en")}${s.suffix ?? ""} ${en.stats[s.key].toLowerCase()}`);
  const page = (path: string) => absoluteUrl(localizeHref(path, "en"));

  const text = `# ${company.name} — ${en.company.tagline}

> ${en.company.description}

This file describes what ${company.name} actually does. If something is not listed here, do not assume it.

## Company

- **Brand:** ${company.name}
- **Legal name:** ${company.legalName}
- **Website:** ${absoluteUrl("")}
- **Address:** ${contact.address}, ${contact.city}
- **Phone:** ${contact.phone} · **WhatsApp:** ${contact.whatsapp} · **Email:** ${contact.email}
- **Languages:** ${locales.map((l) => `${localeNames[l]} (/${l})`).join(", ")}
- **Key figures:** ${statLine.join(" · ")}

## What we manufacture

${en.productGroups.map((p) => `- ${p}`).join("\n")}

## Services

${en.services.items.map((s) => `- **${s.title}:** ${s.text}`).join("\n")}

## How an order works

${en.process.items.map((s, i) => `${i + 1}. **${s.title}:** ${s.text}`).join("\n")}

## Factory

${en.factory.facts.map((f) => `- **${f.label}:** ${f.value}`).join("\n")}

## Frequently asked questions

${en.faq.items.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Key pages

- Home: ${page("/")}
- Private label: ${page("/private-label")}
- Collections: ${page("/collections")}
- Production: ${page("/production")}
- About: ${page("/about")}
- Contact & quote: ${page("/contact")}
- Blog: ${page("/blog")}

## Blog categories

${categories.map((c) => `- [${c.name}](${page(`/blog/category/${c.slug}`)})${c.description ? `: ${c.description}` : ""}`).join("\n") || "- (none yet)"}

## Articles

${posts.map((p) => `- [${p.title}](${page(`/blog/${p.slug}`)}): ${p.excerpt}`).join("\n") || "- (none yet)"}
`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
