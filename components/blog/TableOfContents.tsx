"use client";

import { useEffect, useMemo, useState } from "react";
import type { TocHeading } from "@/lib/blog-html";

type Props = { headings: TocHeading[]; label: string };

/** Highlights the section currently being read. */
function useActiveHeading(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!ids.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -65% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function TocList({ headings, active }: { headings: TocHeading[]; active: string | null }) {
  return (
    <ol className="space-y-1 text-sm">
      {headings.map((h) => (
        <li key={h.id} className={h.level === 3 ? "pl-4" : undefined}>
          <a
            href={`#${h.id}`}
            aria-current={active === h.id ? "location" : undefined}
            className={`-ml-px block border-l py-1.5 pl-4 leading-snug transition-colors ${
              active === h.id ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Desktop: sticky sidebar list. */
export function TableOfContents({ headings, label }: Props) {
  const ids = useMemo(() => headings.map((h) => h.id), [headings]);
  const active = useActiveHeading(ids);
  if (headings.length < 2) return null;
  return (
    <nav aria-label={label} className="sticky top-28">
      <p className="mb-4 text-sm font-medium">{label}</p>
      <div className="border-l border-line">
        <TocList headings={headings} active={active} />
      </div>
    </nav>
  );
}

/** Mobile / tablet: collapsible block above the article. */
export function TableOfContentsCollapsible({ headings, label }: Props) {
  if (headings.length < 2) return null;
  return (
    <details className="group border-y border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
        {label}
        <span className="relative h-3 w-3" aria-hidden>
          <span className="absolute left-0 top-1/2 h-px w-3 bg-ink" />
          <span className="absolute left-1/2 top-0 h-3 w-px bg-ink transition-transform group-open:scale-y-0" />
        </span>
      </summary>
      <nav aria-label={label} className="border-l border-line pb-4">
        <TocList headings={headings} active={null} />
      </nav>
    </details>
  );
}
