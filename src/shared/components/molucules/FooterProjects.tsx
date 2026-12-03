import Link from "next/link";
import { useTranslations } from "next-intl";

export default function FooterProjects() {
  const t = useTranslations("footer");

  const linkStyle = `
    text-[#E9EED0] text-sm
    transition-all duration-300
    hover:text-[#B9A666]
    hover:translate-x-1
  `;

  return (
    <div className="third-slide flex flex-col gap-4">
      <h3 className="font-bold text-white text-lg">{t("projects")}</h3>

      <ul className="flex flex-col gap-2">
        <li>
          <Link href="" className={linkStyle}>
            {t("newCapital")}
          </Link>
        </li>
        <li>
          <Link href="" className={linkStyle}>
            {t("newAlamein")}
          </Link>
        </li>
        <li>
          <Link href="" className={linkStyle}>
            {t("villasForSale")}
          </Link>
        </li>
        <li>
          <Link href="" className={linkStyle}>
            {t("apartmentsForSale")}
          </Link>
        </li>
      </ul>
    </div>
  );
}