import { CircleHelp, Globe, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";

export default function FooterBottomBar() {
  const t = useTranslations("footer");

  return (
    <div className="container mx-auto px-4 md:px-10">
      {/* gold line */}
      <div className="h-px w-full bg-[#C9B458]"></div>

      <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-4 pt-5">
        <p className="text-[#E9EED0] text-xs text-center">{t("copyright")}</p>

        <div className="flex items-center gap-4 text-[#E9EED0]">
          <Share2 size={20} />
          <Globe size={20} />
          <CircleHelp size={20} />
        </div>
      </div>
    </div>
  );
}