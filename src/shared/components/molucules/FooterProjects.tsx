
import Link from "next/link";

export default function FooterProjects() {
  return (
    <div className="third-slide flex flex-col gap-4">
      <h3 className="font-bold text-white text-lg">المشاريع</h3>

      <ul className="flex flex-col gap-2">
        <li>
          <Link
            href="/projects"
            className="inline-block text-[#E9EED0] text-sm transition-all duration-300 hover:text-[#B9A666] hover:translate-x-1"
          >
            مشاريع العاصمه الإدارية الجديدة
          </Link>
        </li>

        <li>
          <Link
            href="/projects"
            className="inline-block text-[#E9EED0] text-sm transition-all duration-300 hover:text-[#B9A666] hover:translate-x-1"
          >
            مشاريع العالمين الجديدة
          </Link>
        </li>

        <li>
          <Link
            href="/properties"
            className="inline-block text-[#E9EED0] text-sm transition-all duration-300 hover:text-[#B9A666] hover:translate-x-1"
          >
            فلل للبيع
          </Link>
        </li>

        <li>
          <Link
            href="/properties"
            className="inline-block text-[#E9EED0] text-sm transition-all duration-300 hover:text-[#B9A666] hover:translate-x-1"
          >
            شقق تمليك
          </Link>
        </li>
      </ul>
    </div>
  );
}
