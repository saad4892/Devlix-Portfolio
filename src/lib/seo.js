export const SITE_URL = "https://devlixsolution.com";
export const DEFAULT_OG_IMAGE = "/images/hero-img.webp";

/** Build page metadata with self-canonical + Open Graph/Twitter tags. */
export function pageMetadata({ title, description, path = "/", image }) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const ogImage = image || DEFAULT_OG_IMAGE;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Devlix",
      type: "website",
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
