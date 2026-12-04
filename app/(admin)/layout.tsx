import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./admin.css";
import { Toaster } from "@/components/admin/ui/sonner";
import { TooltipProvider } from "@/components/admin/ui/tooltip";
import StoreProvider from "@/components/StoreProvider";

const geist = Geist({ variable: "--font-sans", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: { default: "Yönetim Paneli | IEC", template: "%s | IEC Panel" },
  robots: { index: false, follow: false },
};

/** Root layout for the admin area (separate from the localized public site). */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full">
        <StoreProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </StoreProvider>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
