"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/data/site";
import { localizeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/layout/Logo";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { selectMobileMenuOpen, setMobileMenuOpen, toggleMobileMenu } from "@/lib/store/slices/uiSlice";

type Props = {
  locale: Locale;
  nav: Dictionary["nav"];
  quoteLabel: string;
};

export default function Header({ locale, nav, quoteLabel }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const open = useAppSelector(selectMobileMenuOpen);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    dispatch(setMobileMenuOpen(false));
  }, [pathname, dispatch]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Transparent with white text over the dark page hero; white bar once scrolled.
  const solid = scrolled || open;

  const items = navigation.map((item) => {
    const href = localizeHref(item.href, locale);
    const active = item.href === "/" ? pathname === href : pathname.startsWith(href);
    return { ...item, href, active, label: nav[item.key] };
  });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "border-line bg-white text-ink" : "border-white/15 bg-transparent text-white"
      }`}
    >
      <Container className="flex h-18 items-center justify-between gap-8">
        <Logo locale={locale} />

        <nav className="hidden items-center gap-8 xl:flex" aria-label="Main">
          {items.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`text-sm font-medium transition-opacity ${item.active ? "opacity-100" : "opacity-70 hover:opacity-100"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 xl:flex">
          <LanguageSwitcher locale={locale} label={nav.language} />
          <Link
            href={localizeHref("/contact", locale)}
            className={`inline-flex h-10 items-center px-5 text-sm font-medium transition-colors ${
              solid ? "bg-ink text-white hover:bg-neutral-800" : "bg-white text-ink hover:bg-neutral-200"
            }`}
          >
            {quoteLabel}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => dispatch(toggleMobileMenu())}
          className="-mr-2 flex h-11 w-11 items-center justify-center xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? nav.closeMenu : nav.openMenu}
        >
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </Container>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-18 overflow-y-auto bg-white text-ink transition-opacity duration-200 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <Container className="pb-24">
          <nav className="flex flex-col py-4" aria-label="Mobile">
            {items.map((item) => (
              <Link key={item.key} href={item.href} className="border-b border-line py-5 text-2xl font-medium">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="py-8">
            <LanguageSwitcher locale={locale} label={nav.language} variant="list" />
          </div>
        </Container>
      </div>
    </header>
  );
}
