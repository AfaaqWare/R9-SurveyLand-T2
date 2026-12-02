import Link from "next/link";

export default function FooterProjects() {
  return (
    <div className="third-slide flex flex-col gap-4">
      <h3 className="font-bold text-white text-lg">المشاريع</h3>
      <ul className="flex flex-col gap-2">
        <li><Link href="" className="text-[#E9EED0] text-sm">مشاريع العاصمه الإدارية الجديدة</Link></li>
        <li><Link href="" className="text-[#E9EED0] text-sm">مشاريع العالمين الجديدة</Link></li>
        <li><Link href="" className="text-[#E9EED0] text-sm">فلل للبيع</Link></li>
        <li><Link href="" className="text-[#E9EED0] text-sm">شقق تمليك</Link></li>
      </ul>
    </div>
  );
}