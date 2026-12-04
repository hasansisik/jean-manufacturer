import Link from "next/link";
import type { ComponentProps } from "react";
import { localizeHref } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** next/link that prefixes internal paths with the current locale (server components). */
export default async function LocalLink({ href, ...rest }: Props) {
  const locale = await getLocale();
  return <Link href={localizeHref(href, locale)} {...rest} />;
}
