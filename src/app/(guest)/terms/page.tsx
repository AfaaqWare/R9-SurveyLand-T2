import TermsHero from "@/modules/guest/components/organisms/terms/TermsHero";
import TermsIntroNote from "@/modules/guest/components/molecules/terms/TermsIntroNote";
import TermsSections from "@/modules/guest/components/organisms/terms/TermsSections";
import LegalInquiryCta from "@/modules/guest/components/molecules/terms/LegalInquiryCta";

export default function TermsPage() {
  return (
    <main className="ds-bg w-full pb-14 sm:pb-20">
      <TermsHero />
      <TermsIntroNote />
      <TermsSections />
      <LegalInquiryCta />
    </main>
  );
}
