import Packages from "@/components/Packages";
import ScrollAnimations from "@/components/ScrollAnimations";
import ServicesEstimate from "@/components/ServicesEstimate";
import ServicesExcellence from "@/components/ServicesExcellence";
import ServicesPageHero from "@/components/ServicesPageHero";
import ServicesPageList from "@/components/ServicesPageList";
import ServicesProcess from "@/components/ServicesProcess";

export const metadata = {
  title: "Services | Devlix",
  description:
    "Specialized digital solutions built for accelerated growth — software, web, and SEO by Devlix.",
};

export default function ServicesPage() {
  return (
    <main className="flex flex-1 flex-col">
      <ScrollAnimations />
      <ServicesPageHero />
      <ServicesPageList />
      <ServicesExcellence />
      <ServicesProcess />
      <Packages />
      <ServicesEstimate />
    </main>
  );
}
