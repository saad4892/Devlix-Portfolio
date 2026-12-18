import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import CmsPageDetail from "@/components/CmsPageDetail";
import {
  getCmsPageBySlug,
  getHomeSection,
  getHomePortfolios,
  getPortfolioCategories,
  getPublishedCmsPages,
  getPublishedReviews,
} from "@/lib/content";
import { normalizePageSections } from "@/lib/pageSections";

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
  return pageMetadata({
    title: `${page.title} | Devlix`,
    description: page.excerpt || page.title,
    path: `/${slug}`,
  });
}

export default async function CmsSlugPage({ params }) {
  const { slug } = await params;
  if (RESERVED.has(slug)) notFound();

  const page = await getCmsPageBySlug(slug);
  if (!page) notFound();

  const sections = normalizePageSections(page.sections);
  const needs = {
    portfolio: sections.some((s) => s.type === "portfolio"),
    reviews: sections.some((s) => s.type === "reviews"),
    newsletter: sections.some((s) => s.type === "newsletter"),
    contact: sections.some((s) => s.type === "contact"),
  };

  const [
    portfolioProjects,
    portfolioCategories,
    portfolioContent,
    reviews,
    newsletter,
    contact,
  ] = await Promise.all([
    needs.portfolio ? getHomePortfolios() : Promise.resolve([]),
    needs.portfolio ? getPortfolioCategories() : Promise.resolve([]),
    needs.portfolio ? getHomeSection("portfolio") : Promise.resolve({}),
    needs.reviews ? getPublishedReviews() : Promise.resolve([]),
    needs.newsletter ? getHomeSection("newsletter") : Promise.resolve({}),
    needs.contact ? getHomeSection("contact") : Promise.resolve({}),
  ]);

  return (
    <CmsPageDetail
      page={page}
      portfolioProjects={portfolioProjects}
      portfolioCategories={portfolioCategories}
      portfolioContent={portfolioContent}
      reviews={reviews}
      newsletter={newsletter}
      contact={contact}
    />
  );
}
