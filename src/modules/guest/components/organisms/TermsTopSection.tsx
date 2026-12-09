import { useTranslations } from "next-intl";
import PrivacyDetails from "../molecules/privacy/PrivacyDetails";
import PrivacyCommitment from "../molecules/privacy/PrivacyCommitment";

export default function TermsTopSection() {
  const t = useTranslations("privacy");

  return (
    <section className="terms-top-section container mx-auto px-6 md:px-10 py-10">
      <h2 className="font-bold text-lg text-[#1C2638]">{t("contentsTitle")}</h2>

      <PrivacyDetails />
      <PrivacyCommitment />
    </section>
  );
}
