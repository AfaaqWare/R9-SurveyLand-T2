import { ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";

export default function PrivacyCommitment() {
  const t = useTranslations("privacy");

  return (
    <div className="privacy-commitment mt-12 rounded-2xl ds-bg-commitment px-6 py-8 text-center">
      <div className="flex items-center justify-center gap-2">
        <h3 className="font-bold ds-text-blue-dark">{t("commitmentTitle")}</h3>
        <ShieldCheck className="h-5 w-5 ds-text-primary-brand" />
      </div>

      <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-gray-600">
        {t("commitmentText")}
      </p>
    </div>
  );
}