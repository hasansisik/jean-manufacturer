"use client";

import { useState, type FormEvent } from "react";
import { contact, productGroups } from "@/data/site";

const inputClass =
  "h-12 w-full border border-line bg-white px-4 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink";

/**
 * Quote request form.
 * No backend yet: it composes an email to the sales inbox via mailto.
 * Swap `onSubmit` for a Server Action / API route when an email service is connected.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const body = [
      `Name: ${get("name")}`,
      `Company: ${get("company")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Country: ${get("country")}`,
      `Product: ${get("product")}`,
      `Quantity: ${get("quantity")}`,
      "",
      get("message"),
    ].join("\n");
    const subject = `Quote request — ${get("company") || get("name")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit}>
      <h2 className="text-2xl font-medium tracking-tight">Request a quote</h2>
      <p className="mt-3 text-muted">
        Include fabric, wash, quantities per style and target date for the fastest reply.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Company / brand" name="company" />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
        <Field label="Country" name="country" />
        <Field label="Estimated quantity" name="quantity" placeholder="e.g. 500 pcs per style" />
        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm">Product</span>
          <select name="product" className={inputClass} defaultValue="">
            <option value="" disabled>
              Select a product group
            </option>
            {productGroups.map((p) => (
              <option key={p}>{p}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm">Message *</span>
          <textarea
            name="message"
            rows={6}
            required
            className={`${inputClass} h-auto py-3`}
            placeholder="Describe your styles, fabric, wash, labels…"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex h-12 w-full items-center justify-center bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800 sm:w-auto"
      >
        Send request
      </button>

      {sent && (
        <p className="mt-4 text-sm text-muted" role="status">
          Your email app should open with the message ready. If it doesn’t, write to{" "}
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
