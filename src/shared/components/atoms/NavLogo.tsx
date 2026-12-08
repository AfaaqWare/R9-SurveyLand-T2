import Image from "next/image";
import { useTranslations } from "next-intl";
import { navIcon } from "@/assets/images/images";

export default function NavLogo() {
  const t = useTranslations("navbar");

  return (
    <div className="icon-holder flex justify-center items-center">
      <Image
        src={navIcon}
        alt={t("logoAlt")}
        width={183}
        height={48}
        priority
        className="w-[130px] md:w-[183px] h-auto"
      />
    </div>
  );
}
