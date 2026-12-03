
import Link from "next/link";
import { useTranslations } from "next-intl";

type Props = {
  className?: string;
  onLinkClick?: () => void;
};

export default function NavLinks({ className = "", onLinkClick }: Props) {
  const t = useTranslations("navbar");

  const linkStyle = `
    relative pb-1 text-[#B9A666] font-medium
    after:content-[''] after:absolute after:bottom-0 after:right-0
    after:w-0 after:h-[2px] after:bg-[#B9A666]
    after:transition-all after:duration-300
    hover:after:w-full
  `;

  return (
    <div className={className}>
      <Link href="/" onClick={onLinkClick} className={linkStyle}>
        {t("home")}
      </Link>

      <Link href="/properties" onClick={onLinkClick} className={linkStyle}>
        {t("properties")}
      </Link>

      <Link href="/projects" onClick={onLinkClick} className={linkStyle}>
        {t("projects")}
      </Link>

      <Link href="/contact" onClick={onLinkClick} className={linkStyle}>
        {t("contact")}
      </Link>

      <Link href="/about" onClick={onLinkClick} className={linkStyle}>
        {t("about")}
      </Link>

      <Link href="/appointments" onClick={onLinkClick} className={linkStyle}>
        {t("appointments")}
      </Link>
    </div>
  );
}
