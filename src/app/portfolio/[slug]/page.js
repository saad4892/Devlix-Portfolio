import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import PortfolioDetail from "@/components/PortfolioDetail";
import {
  getHomeSection,
  getPortfolioBySlug,
  getPublishedPortfolios,
} from "@/lib/content";

export async function generateStaticParams() {
  try {
    const projects = await getPublishedPortfolios();
    return projects.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getPortfolioBySlug(slug);
  if (!project) return { title: "Portfolio | Devlix" };
  return pageMetadata({
    title: `${project.title} | Devlix Portfolio`,
    description: project.description || project.meta,
    path: `/portfolio/${slug}`,
  });
}

export default async function PortfolioDetailPage({ params }) {
  const { slug } = await params;
  const [project, newsletter, contact] = await Promise.all([
    getPortfolioBySlug(slug),
    getHomeSection("newsletter"),
    getHomeSection("contact"),
  ]);
  if (!project) notFound();

  return (
    <PortfolioDetail
      project={project}
      newsletter={newsletter}
      contact={contact}
    />
  );
}
