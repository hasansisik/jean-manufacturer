import type { ReactNode } from "react";

type Props = {
  label?: string;
  title: string;
  text?: string;
  tone?: "dark" | "light";
  action?: ReactNode;
};

/** Section title block. Same size, spacing and bottom margin everywhere. */
export default function SectionHeading({ label, title, text, tone = "dark", action }: Props) {
  const light = tone === "light";

  return (
    <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {label && (
          <p className={`mb-4 text-sm font-medium ${light ? "text-white/60" : "text-muted"}`}>{label}</p>
        )}
        <h2 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">{title}</h2>
        {text && (
          <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? "text-white/70" : "text-muted"}`}>
            {text}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
