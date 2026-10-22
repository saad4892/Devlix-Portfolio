import About from "@/components/About";
import BenefitCards from "@/components/BenefitCards";
import Blogs from "@/components/Blogs";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import LogoSlider from "@/components/LogoSlider";
import Newsletter from "@/components/Newsletter";
import Packages from "@/components/Packages";
import Portfolio from "@/components/Portfolio";
import ScrollAnimations from "@/components/ScrollAnimations";
import Services from "@/components/Services";
import Stacks from "@/components/Stacks";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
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

export default async function Home() {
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
    <main className="flex flex-1 flex-col">
      <ScrollAnimations />
      <Hero content={home.hero} />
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
    </main>
  );
}
