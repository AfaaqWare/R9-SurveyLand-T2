import { ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";

export default function PrivacyCommitment() {
  const t = useTranslations("privacy");

  return (
    <div className="privacy-commitment mt-12 rounded-2xl bg-[#F1EFEA] px-6 py-8 text-center">
      <div className="flex items-center justify-center gap-2">
        <ShieldCheck className="h-5 w-5 text-[#B9A666]" />
        <h3 className="font-bold text-[#1C2638]">{t("commitmentTitle")}</h3>
        
      </div>

      <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-gray-600">
        {t("commitmentText")}
      </p>
    </div>
  );
}