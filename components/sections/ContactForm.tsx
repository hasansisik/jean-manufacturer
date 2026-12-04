"use client";

import type { FormEvent } from "react";
import { contact } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { selectContactStatus, submitContact } from "@/lib/store/slices/contactSlice";

const inputClass =
  "h-12 w-full border border-line bg-white px-4 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink";

type Props = {
  t: Dictionary["form"];
  productGroups: string[];
  locale: Locale;
};

/** Quote request form — state lives in Redux (contact slice), saved to the database by a thunk. */
export default function ContactForm({ t, productGroups, locale }: Props) {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectContactStatus);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = Object.fromEntries(
      [...new FormData(e.currentTarget).entries()].map(([k, v]) => [k, String(v)]),
    );
    dispatch(submitContact({ ...fields, locale }));
  };

  if (status === "succeeded") {
    return (
      <div role="status" className="border-t border-ink pt-8">
        <h2 className="text-2xl font-medium tracking-tight">{t.title}</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{t.sent}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <h2 className="text-2xl font-medium tracking-tight">{t.title}</h2>
      <p className="mt-3 text-muted">{t.text}</p>

      {/* Honeypot: hidden from people, filled by bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label={t.name} name="name" required />
        <Field label={t.company} name="company" />
        <Field label={t.email} name="email" type="email" required />
        <Field label={t.phone} name="phone" type="tel" />
        <Field label={t.country} name="country" />
        <Field label={t.quantity} name="quantity" placeholder={t.quantityPlaceholder} />
        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm">{t.product}</span>
          <select name="product" className={inputClass} defaultValue="">
            <option value="" disabled>
              {t.productPlaceholder}
            </option>
            {productGroups.map((p) => (
              <option key={p}>{p}</option>
            ))}
            <option>{t.other}</option>
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm">{t.message} *</span>
          <textarea
            name="message"
            rows={6}
            required
            maxLength={5000}
            className={`${inputClass} h-auto py-3`}
            placeholder={t.messagePlaceholder}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-8 inline-flex h-12 w-full items-center justify-center bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "…" : t.submit}
      </button>

      {status === "failed" && (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {t.error}{" "}
          <a href={`mailto:${contact.email}`} className="underline underline-offset-4">
            {contact.email}
          </a>
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label>
      <span className="mb-2 block text-sm">
        {label}
        {required && " *"}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={type === "email" ? 200 : 160}
        className={inputClass}
      />
    </label>
  );
}
