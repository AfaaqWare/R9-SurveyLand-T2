import Image from "next/image";
import { useTranslations } from "next-intl";
import { footerIcon } from "@/assets/images/images";

export default function FooterBrand() {
  const t = useTranslations("footer");

  return (
    <div className="logo-holder flex flex-col gap-3">
      <div className="icon-holder flex gap-[10px] items-center">
        <Image
          src={footerIcon}
          alt={t("logoAlt")}
          className="object-contain"
          width={80}
          height={80}
        />
        <h2 className="text-white text-lg font-bold">{t("brandName")}</h2>
      </div>
      <p className="text-[#E9EED0] text-sm leading-7 max-w-[260px]">
        {t("description")}
      </p>
    </div>
  );
}