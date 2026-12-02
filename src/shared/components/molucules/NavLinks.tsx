
import Link from "next/link";

type Props = {
  className?: string;
  onLinkClick?: () => void;
};

export default function NavLinks({ className = "", onLinkClick }: Props) {
  return (
    <div className={className}>
      <Link
        href="/"
        onClick={onLinkClick}
        className="relative pb-1 text-[#B9A666] font-medium
        after:content-[''] after:absolute after:bottom-0 after:right-0
        after:w-0 after:h-[2px] after:bg-[#B9A666]
        after:transition-all after:duration-300
        hover:after:w-full"
      >
        الرئيسية
      </Link>

      <Link
        href="/properties"
        onClick={onLinkClick}
        className="relative pb-1 text-[#B9A666] font-medium
        after:content-[''] after:absolute after:bottom-0 after:right-0
        after:w-0 after:h-[2px] after:bg-[#B9A666]
        after:transition-all after:duration-300
        hover:after:w-full"
      >
        عقارات
      </Link>

      <Link
        href="/projects"
        onClick={onLinkClick}
        className="relative pb-1 text-[#B9A666] font-medium
        after:content-[''] after:absolute after:bottom-0 after:right-0
        after:w-0 after:h-[2px] after:bg-[#B9A666]
        after:transition-all after:duration-300
        hover:after:w-full"
      >
        مشاريع
      </Link>

      <Link
        href="/contact"
        onClick={onLinkClick}
        className="relative pb-1 text-[#B9A666] font-medium
        after:content-[''] after:absolute after:bottom-0 after:right-0
        after:w-0 after:h-[2px] after:bg-[#B9A666]
        after:transition-all after:duration-300
        hover:after:w-full"
      >
        تواصل معنا
      </Link>

      <Link
        href="/about"
        onClick={onLinkClick}
        className="relative pb-1 text-[#B9A666] font-medium
        after:content-[''] after:absolute after:bottom-0 after:right-0
        after:w-0 after:h-[2px] after:bg-[#B9A666]
        after:transition-all after:duration-300
        hover:after:w-full"
      >
        تعرف علينا
      </Link>

      <Link
        href="/appointments"
        onClick={onLinkClick}
        className="relative pb-1 text-[#B9A666] font-medium
        after:content-[''] after:absolute after:bottom-0 after:right-0
        after:w-0 after:h-[2px] after:bg-[#B9A666]
        after:transition-all after:duration-300
        hover:after:w-full"
      >
        حجز موعد
      </Link>
    </div>
  );
}
