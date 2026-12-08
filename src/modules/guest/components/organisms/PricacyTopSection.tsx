import { useTranslations } from "next-intl";
import PrivacyDetails from "../molecules/PrivacyDetails";
import PrivacyCommitment from "../molecules/PrivacyCommitment";

export default function PrivacyTopSection() {
  const t = useTranslations("privacy");

  return (
     <section className="terms-top-section container mx-auto px-6 md:px-10 py-10">
      <h2 className="font-bold text-xl ds-text-blue-dark">{t("contentsTitle")}</h2>

      <PrivacyDetails />
      <PrivacyCommitment />
    </section>
  );
}