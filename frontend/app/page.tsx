import { SiteHeader } from "../components/SiteHeader";
import { HeroSection } from "../components/HeroSection";
import { ServicesSection } from "../components/ServicesSection";
import { GovernedEngineeringModel } from "../components/GovernedEngineeringModel";
import { ApproachSection } from "../components/ApproachSection";
import { ContactSection } from "../components/ContactSection";
import { SiteFooter } from "../components/SiteFooter";
import { getSiteContent } from "../lib/cms";

export default async function Home() {
  const content = await getSiteContent();
  return <>
    <SiteHeader />
    <main id="main" className="home-page">
      <HeroSection content={content} />
      <ServicesSection content={content} />
      <GovernedEngineeringModel />
      <ApproachSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </>;
}
