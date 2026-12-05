import PartnersSection from "@/modules/guest/components/organisms/PartnersSection";
import TestimonialsSection from "@/modules/guest/components/organisms/TestimonialsSection";

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <PartnersSection />
      <TestimonialsSection />
    </div>
  );
}
