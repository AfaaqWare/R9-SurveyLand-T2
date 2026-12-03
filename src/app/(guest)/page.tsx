import MapSection from "@/modules/guest/components/organisms/map-section/MapSection";
import PartnersSection from "@/modules/guest/components/organisms/PartnersSection";

export default function Home() {
	return (
		<div className="flex justify-center items-center min-h-screen bg-background">
      <MapSection/>
			<PartnersSection />
		</div>
	)

}
