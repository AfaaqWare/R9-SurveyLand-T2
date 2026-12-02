import Hero from "@/modules/guest/components/organisms/home/hero/Hero";
import SearchPanel from "@/modules/guest/components/organisms/home/hero/SearchPanel";
import StatsSection from "@/modules/guest/components/organisms/home/hero/StatsSection";
export default function Home() {
	return (
		<div className="flex flex-1 items-center justify-center bg-background px-6 text-center text-foreground">
			<Hero />
			<div className="relative mx-auto -mt-16 w-[90%] max-w-[1240px] md:-mt-[8.6vw]">
				<SearchPanel />
				<StatsSection />
			</div>
		</div>
	)
}