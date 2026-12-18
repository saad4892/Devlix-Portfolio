import dynamic from "next/dynamic";
import BenefitCards from "@/components/BenefitCards";
import Blogs from "@/components/Blogs";
import HowItWorks from "@/components/HowItWorks";
import LogoSlider from "@/components/LogoSlider";
import Services from "@/components/Services";
import Stacks from "@/components/Stacks";
import Team from "@/components/Team";
import TrustPoints from "@/components/TrustPoints";
import {
  getAllHomeSections,
  getHomeFeaturedServices,
  getHomePortfolios,
  getHomeTeam,
  getPortfolioCategories,
  getPublishedBlogs,
  getPublishedPackages,
  getPublishedReviews,
  getPublishedServices,
} from "@/lib/content";

/**
 * Below-fold interactive sections: code-split so their JS is not part of the
 * initial home bundle. SSR stays on (default) — HTML, SEO and every feature
 * render exactly as before; only the client JS loads in separate chunks.
 */
const About = dynamic(() => import("@/components/About"));
const Contact = dynamic(() => import("@/components/Contact"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const Newsletter = dynamic(() => import("@/components/Newsletter"));
const Packages = dynamic(() => import("@/components/Packages"));
const Portfolio = dynamic(() => import("@/components/Portfolio"));
const Stats = dynamic(() => import("@/components/Stats"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));

/** Below-hero home content — streamed so hero can paint first. */
export default async function HomeRest() {
  const [
    home,
    services,
    featuredServices,
    packagesData,
    blogs,
    reviews,
    portfolioProjects,
    portfolioCategories,
    teamMembers,
  ] = await Promise.all([
    getAllHomeSections(),
    getPublishedServices(),
    getHomeFeaturedServices(),
    getPublishedPackages(),
    getPublishedBlogs(),
    getPublishedReviews(),
    getHomePortfolios(),
    getPortfolioCategories(),
    getHomeTeam(),
  ]);

  return (
    <>
      <LogoSlider />
      <BenefitCards content={home.benefits} featuredServices={featuredServices} />
      <Stats content={home.stats} />
      <About content={home.about} statsItems={home.stats?.items || []} />
      <HowItWorks content={home.howItWorks} />
      <Services content={home.servicesIntro} services={services} />
      <Portfolio
        content={home.portfolio}
        projects={portfolioProjects}
        categories={portfolioCategories}
      />
      <Packages content={packagesData.intro} plans={packagesData.plans} />
      <Stacks content={home.stacks} />
      <Team content={home.team} members={teamMembers} />
      <Testimonials reviews={reviews} />
      <Blogs blogs={blogs} />
      <FAQ content={home.faq} />
      <Newsletter content={home.newsletter} />
      <TrustPoints content={home.trust} />
      <Contact content={home.contact} />
    </>
  );
}
