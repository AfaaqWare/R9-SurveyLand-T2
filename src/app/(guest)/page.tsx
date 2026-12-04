import Hero from "@/modules/guest/components/organisms/home/Hero";
import SearchPanel from "@/modules/guest/components/organisms/home/SearchPanel";
import StatsSection from "@/modules/guest/components/organisms/home/StatsSection";
import PartnersSection from "@/modules/guest/components/organisms/home/PartnersSection";
export default function Home() {
	return (
		<div className="min-h-dvh overflow-x-hidden">
			<Hero />
			<div className="relative mx-auto -mt-16 w-[90%] max-w-[1240px] md:-mt-[8.6vw]">
				<SearchPanel />
				<StatsSection />
				<PartnersSection />
			</div>
		</div>
	)
}