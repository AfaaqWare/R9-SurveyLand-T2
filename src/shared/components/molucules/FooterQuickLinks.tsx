
import Link from "next/link";

export default function FooterQuickLinks() {
  return (
    <div className="second-slide flex flex-col gap-4">
      <h3 className="font-bold text-white text-lg">روابط سريعة</h3>

      <ul className="flex flex-col gap-2">
        <li>
          <Link
            href="/about"
            className="inline-block text-[#E9EED0] text-sm transition-all duration-300 hover:text-[#B9A666] hover:translate-x-1"
          >
            تعرف علينا
          </Link>
        </li>

        <li>
          <Link
            href="/privacy"
            className="inline-block text-[#E9EED0] text-sm transition-all duration-300 hover:text-[#B9A666] hover:translate-x-1"
          >
            سياسة الخصوصية
          </Link>
        </li>

        <li>
          <Link
            href="/terms"
            className="inline-block text-[#E9EED0] text-sm transition-all duration-300 hover:text-[#B9A666] hover:translate-x-1"
          >
            الشروط والأحكام
          </Link>
        </li>

        <li>
          <Link
            href="/contact"
            className="inline-block text-[#E9EED0] text-sm transition-all duration-300 hover:text-[#B9A666] hover:translate-x-1"
          >
            اتصل بنا
          </Link>
        </li>
      </ul>
    </div>
  );
}
