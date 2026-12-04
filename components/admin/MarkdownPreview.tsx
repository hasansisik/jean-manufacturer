"use client";

import Markdown from "react-markdown";

/** Lightweight Markdown preview for the editor. */
export default function MarkdownPreview({ value }: { value: string }) {
  if (!value.trim()) return <p className="text-sm text-muted-foreground">Önizlenecek içerik yok.</p>;
  return (
    <div className="space-y-4 text-sm leading-relaxed [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:mt-4 [&_h3]:font-semibold [&_img]:rounded-md [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5">
      <Markdown>{value}</Markdown>
    </div>
  );
}
