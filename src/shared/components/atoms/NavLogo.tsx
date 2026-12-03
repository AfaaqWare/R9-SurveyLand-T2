import Image from "next/image";
import { useTranslations } from "next-intl";

export default function NavLogo() {
  const t = useTranslations("navbar");

  return (
    <div className="icon-holder flex justify-center items-center">
      <Image
        src="/assets/images/navicon.svg"
        alt={t("logoAlt")}
        width={183}
        height={48}
        priority
        className="w-[130px] md:w-[183px] h-auto"
      />
    </div>
  );
}
