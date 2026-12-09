import { useTranslations } from "next-intl";
import PageHero from "../PageHero";

type Props = {
  namespace: "privacy" | "terms";
};

export default function PrivacyHero({ namespace }: Props) {
  const t = useTranslations(namespace);

  return (
    <PageHero
      image="/assets/images/TermsHero.png"
      imageAlt={t("heroAlt")}
      badge={t("heroBadge")}
      title={t("heroTitle")}
      description={t("heroDescription")}
      note={t("lastUpdated")}
    />
  );
}