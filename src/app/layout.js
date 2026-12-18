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
  metadataBase: new URL("https://devlixsolution.com"),
  title: {
    default: "Devlix | Healthcare Software, Medical SEO & AI Agents",
    template: "%s",
  },
  description:
    "Devlix builds clinic software, medical websites, local SEO and AI appointment agents for healthcare practices.",
  alternates: { canonical: "https://devlixsolution.com" },
  openGraph: {
    title: "Devlix | Healthcare Software, Medical SEO & AI Agents",
    description:
      "Clinic software, medical websites, local SEO and AI appointment agents for healthcare practices.",
    url: "https://devlixsolution.com",
    siteName: "Devlix",
    type: "website",
    images: [{ url: "/images/hero-img.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Devlix | Healthcare Software, Medical SEO & AI Agents",
    description:
      "Clinic software, medical websites, local SEO and AI appointment agents for healthcare practices.",
    images: ["/images/hero-img.webp"],
  },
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
        {/* CMS images are served from Cloudinary — warm the connection early */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://devlixsolution.com/#organization",
                  name: "Devlix",
                  url: "https://devlixsolution.com",
                  logo: "https://devlixsolution.com/images/devlix-logo.png",
                  email: "info.devlixsolution@gmail.com",
                },
                {
                  "@type": "WebSite",
                  "@id": "https://devlixsolution.com/#website",
                  url: "https://devlixsolution.com",
                  name: "Devlix",
                  publisher: {
                    "@id": "https://devlixsolution.com/#organization",
                  },
                },
              ],
            }),
          }}
        />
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
