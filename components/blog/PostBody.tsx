import Markdown from "react-markdown";

/** Renders an article's Markdown body with the site's typography. */
export default function PostBody({ markdown }: { markdown: string }) {
  return (
    <div className="text-base leading-relaxed text-ink/80 md:text-lg">
      <Markdown
        components={{
          h2: ({ children }) => (
            <h2 className="mb-4 mt-12 text-2xl font-medium tracking-tight text-ink first:mt-0">{children}</h2>
          ),
          h3: ({ children }) => <h3 className="mb-3 mt-10 text-xl font-medium text-ink">{children}</h3>,
          p: ({ children }) => <p className="mb-6">{children}</p>,
          ul: ({ children }) => <ul className="mb-6 border-t border-line">{children}</ul>,
          ol: ({ children }) => <ol className="mb-6 list-decimal space-y-2 pl-6">{children}</ol>,
          li: ({ children }) => <li className="border-b border-line py-3 [ol_&]:border-0 [ol_&]:py-0">{children}</li>,
          a: ({ href, children }) => (
            <a href={href} className="text-ink underline underline-offset-4" rel="noopener noreferrer">
              {children}
            </a>
          ),
          strong: ({ children }) => <strong className="font-medium text-ink">{children}</strong>,
          blockquote: ({ children }) => (
            <blockquote className="mb-6 border-l-2 border-ink pl-6 text-ink">{children}</blockquote>
          ),
          img: ({ src, alt }) =>
            // eslint-disable-next-line @next/next/no-img-element
            typeof src === "string" ? <img src={src} alt={alt ?? ""} className="mb-6 w-full" loading="lazy" /> : null,
        }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}
