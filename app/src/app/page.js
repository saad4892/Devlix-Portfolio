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

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <ScrollAnimations />
      <Hero />
      <LogoSlider />
      <BenefitCards />
      <Stats />
      <About />
      <HowItWorks />
      <Services />
      <Portfolio />
      <Packages />
      <Stacks />
      <Team />
      <Testimonials />
      <Blogs />
      <FAQ />
      <Newsletter />
      <TrustPoints />
      <Contact />
    </main>
  );
}
