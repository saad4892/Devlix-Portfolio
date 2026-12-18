import {
  getPublishedBlogs,
  getPublishedCmsPages,
  getPublishedPortfolios,
  getPublishedServices,
  getPublishedTeam,
} from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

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

async function safe(fn) {
  try {
    return (await fn()) || [];
  } catch {
    return [];
  }
}

export default async function sitemap() {
  const [services, blogs, portfolios, team, pages] = await Promise.all([
    safe(getPublishedServices),
    safe(getPublishedBlogs),
    safe(getPublishedPortfolios),
    safe(getPublishedTeam),
    safe(getPublishedCmsPages),
  ]);

  const entry = (path, priority, changeFrequency = "weekly") => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  });

  return [
    entry("", 1, "daily"),
    entry("/services", 0.9),
    entry("/portfolio", 0.8),
    entry("/blogs", 0.8),
    entry("/team", 0.7),
    ...services
      .filter((s) => s.slug)
      .map((s) => entry(`/services/${s.slug}`, 0.8)),
    ...blogs.filter((b) => b.slug).map((b) => entry(`/blogs/${b.slug}`, 0.7)),
    ...portfolios
      .filter((p) => p.slug)
      .map((p) => entry(`/portfolio/${p.slug}`, 0.6)),
    ...team.filter((m) => m.slug).map((m) => entry(`/team/${m.slug}`, 0.5)),
    ...pages
      .filter((p) => p.slug && !RESERVED.has(p.slug))
      .map((p) => entry(`/${p.slug}`, 0.6)),
  ];
}
