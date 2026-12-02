import Link from "next/link";

type Props = {
  className?: string;
  onLinkClick?: () => void;
};

export default function NavLinks({ className = "", onLinkClick }: Props) {
  return (
    <div className={className}>
      <Link href="/" onClick={onLinkClick} className="text-[#B9A666] font-medium">الرئيسية</Link>
      <Link href="/properties" onClick={onLinkClick} className="text-[#B9A666] font-medium">عقارات</Link>
      <Link href="/projects" onClick={onLinkClick} className="text-[#B9A666] font-medium">مشاريع</Link>
      <Link href="/contact" onClick={onLinkClick} className="text-[#B9A666] font-medium">تواصل معنا</Link>
      <Link href="/about" onClick={onLinkClick} className="text-[#B9A666] font-medium">تعرف علينا</Link>
      <Link href="/appointments" onClick={onLinkClick} className="text-[#B9A666] font-medium">حجز موعد</Link>
    </div>
  );
}