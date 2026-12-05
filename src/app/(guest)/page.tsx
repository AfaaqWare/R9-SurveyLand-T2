import PartnersSection from "@/modules/guest/components/organisms/PartnersSection";
import TestimonialsSection from "@/modules/guest/components/organisms/testimonials-section";

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <PartnersSection />
      <TestimonialsSection />
    </div>
  );
}
