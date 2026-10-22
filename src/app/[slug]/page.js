import { notFound } from "next/navigation";
import CmsPageDetail from "@/components/CmsPageDetail";
import { getCmsPageBySlug, getPublishedCmsPages } from "@/lib/content";

/** Paths owned by other app routes — never treat as CMS pages. */
const RESERVED = new Set([
  "admin",
  "api",
  "blogs",
  "portfolio",
  "services",
  "team",
  "pages",
  "login",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
]);

export async function generateStaticParams() {
  try {
    const pages = await getPublishedCmsPages();
    return pages
      .filter((p) => p.slug && !RESERVED.has(p.slug))
      .map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (RESERVED.has(slug)) return {};
  const page = await getCmsPageBySlug(slug);
  if (!page) return { title: "Page | Devlix" };
  return {
    title: `${page.title} | Devlix`,
    description: page.excerpt || page.title,
  };
}

export default async function CmsSlugPage({ params }) {
  const { slug } = await params;
  if (RESERVED.has(slug)) notFound();

  const page = await getCmsPageBySlug(slug);
  if (!page) notFound();

  return <CmsPageDetail page={page} />;
}
