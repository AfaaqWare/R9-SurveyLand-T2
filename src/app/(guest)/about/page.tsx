import AboutContact from "@/modules/guest/components/organisms/about/AboutContact";
import AboutHero from "@/modules/guest/components/organisms/about/AboutHero";
import OurTeam from "@/modules/guest/components/organisms/about/OurTeam";
import FeaturesSection from "@/modules/guest/components/organisms/about/FeaturesSection";

export default function AboutPage() {
  return (
    <main className="w-full">
      <AboutHero />
      <FeaturesSection />
      <OurTeam />
      <AboutContact />
    </main>
  );
}
