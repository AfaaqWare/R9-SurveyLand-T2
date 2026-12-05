import AboutContact from "@/modules/guest/components/organisms/about/AboutContact";
import AboutHero from "@/modules/guest/components/organisms/about/AboutHero";
import OurTeam from '@/modules/guest/components/organisms/about/OurTeam';

export default function AboutPage() {
  return (
    <main className="w-full">
      <AboutHero />
      <OurTeam />
      <AboutContact />
    </main>
  );
}
