import { marked } from "marked";

export type TocHeading = { id: string; text: string; level: 2 | 3 };

const decode = (text: string) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ");

/** Unicode-aware anchor id: works for Latin, Turkish, Azerbaijani and Chinese headings. */
function anchorId(text: string) {
  return (
    text
      .toLocaleLowerCase()
      .replace(/ı/g, "i") // Turkish dotless i and Azerbaijani schwa have no
      .replace(/ə/g, "e") // decomposed form, so map them to Latin letters
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "section"
  );
}

/**
 * Prepares an article for rendering:
 * - legacy Markdown content is converted to HTML,
 * - every H2/H3 gets a unique id (used by the table of contents and deep links),
 * - tables are wrapped so they scroll horizontally on small screens.
 * The HTML itself is sanitized by the API when the post is saved.
 */
export function prepareArticle(content: string): { html: string; headings: TocHeading[] } {
  const source = /^\s*</.test(content) ? content : (marked.parse(content ?? "", { async: false }) as string);
  const headings: TocHeading[] = [];
  const used = new Map<string, number>();

  const html = source
    .replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_match, level: string, attrs: string, inner: string) => {
      const text = decode(inner.replace(/<[^>]+>/g, "")).trim();
      if (!text) return _match;
      const base = anchorId(text);
      const count = used.get(base) ?? 0;
      used.set(base, count + 1);
      const id = count ? `${base}-${count + 1}` : base;
      headings.push({ id, text, level: Number(level) as 2 | 3 });
      const cleanAttrs = attrs.replace(/\s*id="[^"]*"/i, "");
      return `<h${level} id="${id}"${cleanAttrs}>${inner}</h${level}>`;
    })
    .replace(/<table/gi, '<div class="table-scroll"><table')
    .replace(/<\/table>/gi, "</table></div>");

  return { html, headings };
}

/**
 * FAQ items for FAQPage structured data: every H3 that ends with a question
 * mark, answered by the paragraphs (and lists) that follow it up to the next heading.
 */
export function extractFaq(html: string): { q: string; a: string }[] {
  const faq: { q: string; a: string }[] = [];
  const re = /<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h[234][\s>]|$)/gi;
  for (const [, heading, body] of html.matchAll(re)) {
    const q = htmlToText(heading);
    const a = htmlToText(body);
    if (/[?？]$/.test(q) && a) faq.push({ q, a });
  }
  return faq;
}

/** Plain text from HTML (for word counts and descriptions). */
export const htmlToText = (html: string) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
