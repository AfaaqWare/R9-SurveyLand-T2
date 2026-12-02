import PartnersSection from "@/modules/guest/components/organisms/PartnersSection";

export default function Home() {
	return (
		<div className="flex justify-center items-center h-screen bg-background">
			<PartnersSection />
		</div>
	)
  return (
    <div className="flex flex-1 items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="text-2xl font-medium">
        Hi Team 👋
        <br />
        This is the
        <span className="underline">Aqar Road</span>
        Project
      </p>
    </div>
  );
}
