import MapSection from "@/modules/guest/components/organisms/map-section/MapSection";
import PartnersSection from "@/modules/guest/components/organisms/PartnersSection";
import TestimonialsSection from "@/modules/guest/components/organisms/TestimonialsSection";

export default function Home() {
	return (
		<div className="flex justify-center items-center min-h-screen bg-background">
      <MapSection/>
			<PartnersSection />
      <TestimonialsSection />
		</div>
	)
}
