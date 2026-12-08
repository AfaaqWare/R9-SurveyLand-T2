import Link from "next/link";
import { useTranslations } from "next-intl";

export default function FooterQuickLinks() {
  const t = useTranslations("footer");

  const linkStyle = `
    text-[#E9EED0] text-sm
    transition-all duration-300
    hover:text-[#B9A666]
    hover:translate-x-1
  `;

  return (
    <div className="second-slide flex flex-col gap-4">
      <h3 className="font-bold text-white text-lg">{t("quickLinks")}</h3>

      <ul className="flex flex-col gap-2">
        <li>
          <Link href="/about" className={linkStyle}>
            {t("about")}
          </Link>
        </li>
        <li>
          <Link href="/privacy" className={linkStyle}>
            {t("privacy")}
          </Link>
        </li>
        <li>
          <Link href="/terms" className={linkStyle}>
            {t("terms")}
          </Link>
        </li>
        <li>
          <Link href="/contact-us" className={linkStyle}>
            {t("contact")}
          </Link>
        </li>
      </ul>
    </div>
  );
}
