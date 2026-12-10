import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "../globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import StoreProvider from "@/components/StoreProvider";
import { company } from "@/data/site";
import { locales, localeTags } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { SITE_URL, alternates } from "@/lib/seo";
import SiteSchema from "@/components/seo/SiteSchema";
import AnalyticsTracker from "@/components/analytics/AnalyticsTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: company.name,
    category: "manufacturing",
    creator: company.legalName,
    publisher: company.legalName,
    formatDetection: { telephone: false, email: false, address: false },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon.png", type: "image/png", sizes: "512x512" },
      ],
      apple: "/apple-icon.png",
    },
    title: {
      default: `${t.meta.title} | ${company.name}`,
      template: `%s | ${company.name}`,
    },
    description: t.meta.description,
    alternates: alternates("/", locale),
    openGraph: {
      type: "website",
      siteName: company.name,
      locale: localeTags[locale],
      images: ["/images/heroes/production.jpg"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#111111",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <html lang={localeTags[locale]} data-scroll-behavior="smooth" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteSchema />
        <StoreProvider>
          <Header locale={locale} nav={t.nav} quoteLabel={t.common.getQuote} />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileActionBar />
          {/* Reads the pathname, so it must not block the static shell */}
          <Suspense fallback={null}>
            <AnalyticsTracker />
          </Suspense>
        </StoreProvider>
      </body>
    </html>
  );
}
