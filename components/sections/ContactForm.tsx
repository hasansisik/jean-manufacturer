"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

const inputClass =
  "h-12 w-full border border-line bg-white px-4 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink";

type Props = {
  t: Dictionary["form"];
  productGroups: string[];
};

/**
 * Quote request form.
 * No backend yet: it composes an email to the sales inbox via mailto.
 * Swap `onSubmit` for a Server Action / API route when an email service is connected.
 */
export default function ContactForm({ t, productGroups }: Props) {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const body = [
      `${t.name}: ${get("name")}`,
      `${t.company}: ${get("company")}`,
      `${t.email}: ${get("email")}`,
      `${t.phone}: ${get("phone")}`,
      `${t.country}: ${get("country")}`,
      `${t.product}: ${get("product")}`,
      `${t.quantity}: ${get("quantity")}`,
      "",
      get("message"),
    ].join("\n");
    const subject = `${t.subject} — ${get("company") || get("name")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit}>
      <h2 className="text-2xl font-medium tracking-tight">{t.title}</h2>
      <p className="mt-3 text-muted">{t.text}</p>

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
            className={`${inputClass} h-auto py-3`}
            placeholder={t.messagePlaceholder}
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex h-12 w-full items-center justify-center bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800 sm:w-auto"
      >
        {t.submit}
      </button>

      {sent && (
        <p className="mt-4 text-sm text-muted" role="status">
          {t.sent}{" "}
          <a href={`mailto:${contact.email}`} className="text-ink underline underline-offset-4">
            {contact.email}
          </a>
          .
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
      <input name={name} type={type} required={required} placeholder={placeholder} className={inputClass} />
    </label>
  );
}
