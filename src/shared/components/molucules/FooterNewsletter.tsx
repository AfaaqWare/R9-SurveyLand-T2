import { useTranslations } from "next-intl";

export default function FooterNewsletter() {
  const t = useTranslations("footer");

  return (
    <div className="fourth-slide flex flex-col gap-4">
      <h3 className="text-white font-bold text-lg">{t("newsletter")}</h3>
      <p className="text-[#E9EED0] text-sm">{t("newsletterText")}</p>
      <div className="for-input flex items-stretch gap-2">
        <input
          type="email"
          name="email"
          placeholder={t("emailPlaceholder")}
          className="border border-gray-500 rounded-md bg-transparent text-white text-sm placeholder:text-gray-400 py-2 px-3 w-full min-w-0 lg:w-[220px]"
        />
        <button className="bg-[#6F643D] rounded-md text-white text-sm font-bold py-2 px-4 shrink-0">
          {t("subscribe")}
        </button>
      </div>
    </div>
  );
}