import AboutContact from "@/modules/guest/components/organisms/AboutContact";
import AboutHero from "@/modules/guest/components/organisms/AboutHero";
import OurTeam from '@/modules/guest/components/organisms/OurTeam';

export default function AboutPage() {
  return (
    <main className="w-full">
      <AboutHero />
      <OurTeam />
      <AboutContact />
    </main>
  );
}
