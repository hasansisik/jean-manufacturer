import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import { company } from "@/data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jean-manufacturer.com"),
  title: {
    default: `${company.tagline} | ${company.name}`,
    template: `%s | ${company.name}`,
  },
  description:
    "EIC is a private label jeans manufacturer in Istanbul, Turkey. Men's, women's and children's denim — pattern, cutting, sewing, washing and packing under one roof. 10,000 pcs/month.",
  keywords: [
    "private label jeans manufacturer",
    "jeans manufacturer Turkey",
    "denim manufacturer Istanbul",
    "private label denim",
    "jeans factory Turkey",
  ],
  openGraph: {
    type: "website",
    siteName: company.name,
    images: ["/images/hero-poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
