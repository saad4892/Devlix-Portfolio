import { Plus_Jakarta_Sans } from "next/font/google";
import AdminHide from "@/components/AdminHide";
import Header from "@/components/Header";
import PublicChrome from "@/components/PublicChrome";
import SiteFooter from "@/components/SiteFooter";
import { getSiteSettings } from "@/lib/content";
import { optimizeImageUrl } from "@/lib/imageUrl";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-sans-flex",
  weight: ["400", "500", "600"],
  adjustFontFallback: true,
});

export const revalidate = 60;

export const metadata = {
  title: "Devlix",
  description: "Devlix web application",
  icons: {
    icon: "/favicon.png",
  },
};

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings();
  const chromeLogo = optimizeImageUrl(
    settings?.footerLogoUrl ||
      settings?.logoUrl ||
      "/images/devlix-logo-white.png",
    { width: 240, quality: 65 }
  );

  return (
    <html lang="en" className={`h-full ${sans.variable}`}>
      <body
        className={`${sans.className} flex min-h-full flex-col bg-bg-main font-sans text-text-primary`}
        suppressHydrationWarning
      >
        <PublicChrome logoUrl={chromeLogo} />
        <AdminHide>
          <Header settings={settings} />
        </AdminHide>
        {children}
        <AdminHide>
          <SiteFooter settings={settings} />
        </AdminHide>
      </body>
    </html>
  );
}
