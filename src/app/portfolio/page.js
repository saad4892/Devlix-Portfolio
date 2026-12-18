import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/seo";
import Newsletter from "@/components/Newsletter";
import PortfolioPageGrid from "@/components/PortfolioPageGrid";
import PortfolioPageHero from "@/components/PortfolioPageHero";
import ScrollAnimations from "@/components/ScrollAnimations";
import ServicesEstimate from "@/components/ServicesEstimate";
import {
  getHomeSection,
  getPortfolioCategories,
  getPublishedPortfolios,
} from "@/lib/content";

export const metadata = pageMetadata({
  title: "Portfolio | Devlix",
  description:
    "Selected Devlix case studies — web design, development, WordPress, and SEO projects with real outcomes.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const [projects, categories, newsletter, contact] = await Promise.all([
    getPublishedPortfolios(),
    getPortfolioCategories(),
    getHomeSection("newsletter"),
    getHomeSection("contact"),
  ]);

  return (
    <main className="flex flex-1 flex-col">
      <ScrollAnimations />
      <PortfolioPageHero />
      <PortfolioPageGrid projects={projects} categories={categories} />
      <ServicesEstimate />
      <Newsletter content={newsletter} />
      <Contact content={contact} />
    </main>
  );
}
