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
import { alternates } from "@/lib/seo";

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
    metadataBase: new URL("https://jean-manufacturer.com"),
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
      images: ["/images/hero-poster.jpg"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#111111",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <html lang={localeTags[locale]} className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <StoreProvider>
          <Header locale={locale} nav={t.nav} quoteLabel={t.common.getQuote} />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileActionBar />
        </StoreProvider>
      </body>
    </html>
  );
}
