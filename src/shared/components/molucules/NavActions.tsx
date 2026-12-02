import { Plus } from "lucide-react";
import Link from "next/link";

type Props = {
  className?: string;
  onLinkClick?: () => void;
};

export default function NavActions({ className = "", onLinkClick }: Props) {
  return (
    <div className={className}>
      <Link href="/login" onClick={onLinkClick} className="font-medium">
        تسجيل الدخول
      </Link>

      <Link
        href="/properties/add"
        onClick={onLinkClick}
        className="bg-[#B9A666] text-white px-5 py-2 rounded-md flex gap-2 items-center justify-center"
      >
        <Plus className="w-4 h-4" />
        <span>أضف عقار</span>
      </Link>
    </div>
  );
}