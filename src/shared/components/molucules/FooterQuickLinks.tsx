import Link from "next/link";

export default function FooterQuickLinks() {
  return (
    <div className="second-slide flex flex-col gap-4">
      <h3 className="font-bold text-white text-lg">روابط سريعة</h3>
      <ul className="flex flex-col gap-2">
        <li><Link href="" className="text-[#E9EED0] text-sm">تعرف علينا</Link></li>
        <li><Link href="" className="text-[#E9EED0] text-sm">سياسة الخصوصية</Link></li>
        <li><Link href="" className="text-[#E9EED0] text-sm">الشروط والأحكام</Link></li>
        <li><Link href="" className="text-[#E9EED0] text-sm">اتصل بنا</Link></li>
      </ul>
    </div>
  );
}