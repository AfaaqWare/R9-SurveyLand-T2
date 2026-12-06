import Hero from "@/modules/guest/components/organisms/home/Hero";
import SearchPanel from "@/modules/guest/components/organisms/home/SearchPanel";
import StatsSection from "@/modules/guest/components/organisms/home/StatsSection";
import MapSection from "@/modules/guest/components/organisms/map-section/MapSection";
import PartnersSection from "@/modules/guest/components/organisms/home/PartnersSection";
import TestimonialsSection from "@/modules/guest/components/organisms/TestimonialsSection";

export default function Home() {
	return (
		<div className="flex flex-col justify-center items-center bg-background overflow-x-hidden">
			<Hero />
			<div className="relative mx-auto -mt-16 w-[90%] max-w-[1240px] md:-mt-[8.6vw]">
				<SearchPanel />
				<StatsSection />
			</div>
      <MapSection/>
			<PartnersSection />
      <TestimonialsSection />
		</div>
	)
}
