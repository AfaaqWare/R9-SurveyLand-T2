import Image from "next/image";

export default function FooterBrand() {
  return (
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
  );
}