import Packages from "@/components/Packages";
import { pageMetadata } from "@/lib/seo";
import ScrollAnimations from "@/components/ScrollAnimations";
import ServicesEstimate from "@/components/ServicesEstimate";
import ServicesExcellence from "@/components/ServicesExcellence";
import ServicesPageHero from "@/components/ServicesPageHero";
import ServicesPageList from "@/components/ServicesPageList";
import ServicesProcess from "@/components/ServicesProcess";
import { getPublishedPackages, getPublishedServices } from "@/lib/content";

export const metadata = pageMetadata({
  title: "Services | Devlix",
  description:
    "Specialized digital solutions built for accelerated growth — software, web, and SEO by Devlix.",
  path: "/services",
});

export default async function ServicesPage() {
  const [services, packagesData] = await Promise.all([
    getPublishedServices(),
    getPublishedPackages(),
  ]);

  return (
    <main className="flex flex-1 flex-col">
      <ScrollAnimations />
      <ServicesPageHero />
      <ServicesPageList services={services} />
      <ServicesExcellence />
      <ServicesProcess />
      <Packages content={packagesData.intro} plans={packagesData.plans} />
      <ServicesEstimate />
    </main>
  );
}
