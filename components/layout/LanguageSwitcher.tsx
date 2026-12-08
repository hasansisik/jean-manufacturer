"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { locales, localeNames, type Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  label: string;
  /** "dropdown" for the desktop header, "list" for the mobile menu. */
  variant?: "dropdown" | "list";
};

/** Swap the leading /<locale> segment of the current path. */
function switchPath(pathname: string, target: Locale) {
  const parts = pathname.split("/");
  parts[1] = target;
  return parts.join("/") || `/${target}`;
}

export default function LanguageSwitcher({ locale, label, variant = "dropdown" }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (variant === "list") {
    return (
      <div>
        <p className="text-sm text-muted">{label}</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={switchPath(pathname, l)}
                hrefLang={l}
                aria-current={l === locale ? "true" : undefined}
                className={l === locale ? "font-medium" : "text-muted"}
              >
                {localeNames[l]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={label}
        className="flex h-10 items-center gap-1.5 text-sm font-medium uppercase opacity-80 transition-opacity hover:opacity-100"
      >
        {locale}
        <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden>
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      {open && (
        <ul className="absolute right-0 top-full mt-2 w-48 border border-line bg-white py-2 text-ink shadow-sm">
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={switchPath(pathname, l)}
                hrefLang={l}
                onClick={() => setOpen(false)}
                aria-current={l === locale ? "true" : undefined}
                className={`flex items-center justify-between px-4 py-2 text-sm transition-colors hover:bg-stone ${
                  l === locale ? "font-medium" : "text-muted hover:text-ink"
                }`}
              >
                {localeNames[l]}
                <span className="text-xs uppercase text-muted">{l}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
