import Image from "next/image";
import Link from "next/link";
import { CircleHelp, Globe, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer dir="rtl" className="py-5 px-3 bg-[#1C2638]">
      <div className="footer-container container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-between lg:items-start gap-8 lg:gap-10 px-4 md:px-10 pt-6 pb-10 lg:pb-12">
        {/* first section of the footer */}
        <div className="logo-holder flex flex-col gap-3">
          <div className="icon-holder flex gap-[10px] items-center">
            <Image
              src="/footericon.svg"
              alt="Logo"
              className="object-contain"
              width={80}
              height={80}
            />
            <h2 className="text-white text-lg font-bold">عقار رود</h2>
          </div>
          <p className="text-[#E9EED0] text-sm leading-7 max-w-[260px]">
            المنصة العقارية الأكثر ثقة في مصر والشرق الاوسط ، نوفر لك حلولاً
            سكنية واستثمارية متكاملة بلمسة تقنية حديثة.
          </p>
        </div>

        {/* second section of the footer */}
        <div className="second-slide flex flex-col gap-4">
          <h3 className="font-bold text-white text-lg">روابط سريعة</h3>
          <ul className="flex flex-col gap-2">
            <li><Link href="" className="text-[#E9EED0] text-sm">تعرف علينا</Link></li>
            <li><Link href="" className="text-[#E9EED0] text-sm">سياسة الخصوصية</Link></li>
            <li><Link href="" className="text-[#E9EED0] text-sm">الشروط والأحكام</Link></li>
            <li><Link href="" className="text-[#E9EED0] text-sm">اتصل بنا</Link></li>
          </ul>
        </div>

        {/* third section of the footer */}
        <div className="third-slide flex flex-col gap-4">
          <h3 className="font-bold text-white text-lg">المشاريع</h3>
          <ul className="flex flex-col gap-2">
            <li><Link href="" className="text-[#E9EED0] text-sm">مشاريع العاصمه الإدارية الجديدة</Link></li>
            <li><Link href="" className="text-[#E9EED0] text-sm">مشاريع العالمين الجديدة</Link></li>
            <li><Link href="" className="text-[#E9EED0] text-sm">فلل للبيع</Link></li>
            <li><Link href="" className="text-[#E9EED0] text-sm">شقق تمليك</Link></li>
          </ul>
        </div>

        {/* fourth section of the footer */}
        <div className="fourth-slide flex flex-col gap-4">
          <h3 className="text-white font-bold text-lg">النشرة البريدية</h3>
          <p className="text-[#E9EED0] text-sm">
            اشترك لتصلك أحدث المشاريع والعروض العقارية حصرياً.
          </p>
          <div className="for-input flex items-stretch gap-2">
            <input
              type="email"
              name="email"
              placeholder="بريدك الإلكتروني"
              className="border border-gray-500 rounded-md bg-transparent text-white text-sm placeholder:text-gray-400 py-2 px-3 w-full min-w-0 lg:w-[220px]"
            />
            <button className="bg-[#6F643D] rounded-md text-white text-sm font-bold py-2 px-4 shrink-0">
              اشترك
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-10">
        <div className="h-px w-full bg-[#C9B458]"></div>

        {/* bottom bar */}
        <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-4 pt-5">
          <p className="text-[#E9EED0] text-xs text-center">© 2026 جميع الحقوق محفوظة عقار رود .</p>

          <div className="flex items-center gap-4 text-[#E9EED0]">
            <Share2 size={20} />
            <Globe size={20} />
            <CircleHelp size={20} />
          </div>
        </div>
      </div>
    </footer>
  );
}