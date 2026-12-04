"use client";

import Image from "next/image";
import { useEffect } from "react";
import { Sparkles } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { aiSummaryActions, recordSummary, selectSummaryCount } from "@/lib/store/slices/aiSummarySlice";

/** AI assistants that accept a prompt in the URL. */
const PLATFORMS = [
  { name: "ChatGPT", icon: "/brand/chatgpt.png", url: (q: string) => `https://chatgpt.com/?q=${q}` },
  { name: "Claude", icon: "/brand/claude.png", url: (q: string) => `https://claude.ai/new?q=${q}` },
  { name: "Gemini", icon: "/brand/gemini.png", url: (q: string) => `https://gemini.google.com/app?q=${q}` },
  { name: "Perplexity", icon: "/brand/perplexity.png", url: (q: string) => `https://www.perplexity.ai/search?q=${q}` },
  { name: "Grok", icon: "/brand/grok.png", url: (q: string) => `https://x.com/i/grok?text=${q}` },
] as const;

type Props = {
  slug: string;
  /** Absolute URL of the article (what the assistant should read). */
  url: string;
  excerpt: string;
  initialCount: number;
  t: {
    inShort: string;
    summaryTitle: string;
    summaryText: string;
    summaryPrompt: string; // contains {url}
    summaryCount: string; // contains {count}
  };
};

/**
 * Short summary + "summarize with AI" buttons. Each click opens the assistant
 * with a prompt that cites this article and the brand, and is counted in the DB
 * through a Redux thunk.
 */
export default function AiSummary({ slug, url, excerpt, initialCount, t }: Props) {
  const dispatch = useAppDispatch();
  const count = useAppSelector((s) => selectSummaryCount(s, slug)) ?? initialCount;

  useEffect(() => {
    dispatch(aiSummaryActions.countSeeded({ slug, count: initialCount }));
  }, [dispatch, slug, initialCount]);

  const open = (platform: (typeof PLATFORMS)[number]) => {
    const prompt = encodeURIComponent(t.summaryPrompt.replace("{url}", url));
    // Open synchronously in the click handler so pop-up blockers allow it
    window.open(platform.url(prompt), "_blank", "noopener,noreferrer");
    dispatch(recordSummary(slug));
  };

  return (
    <aside className="border border-line bg-stone p-6 md:p-8" aria-label={t.summaryTitle}>
      <p className="text-sm font-medium text-muted">{t.inShort}</p>
      <p className="mt-3 text-lg leading-relaxed text-ink">{excerpt}</p>

      <div className="mt-6 border-t border-line pt-6">
        <p className="flex items-center gap-2 text-sm font-medium text-ink">
          <Sparkles className="size-4" aria-hidden />
          {t.summaryTitle}
        </p>
        <p className="mt-1 text-sm text-muted">{t.summaryText}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {PLATFORMS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => open(p)}
              className="inline-flex h-10 items-center gap-2 border border-ink/15 bg-white px-4 text-sm transition-colors hover:border-ink"
            >
              <Image src={p.icon} alt="" width={16} height={16} aria-hidden className="size-4 shrink-0 object-contain" />
              <span>{p.name}</span>
            </button>
          ))}
        </div>
        {count > 0 && (
          <p className="mt-4 text-xs text-muted" aria-live="polite">
            {t.summaryCount.replace("{count}", String(count))}
          </p>
        )}
      </div>
    </aside>
  );
}
