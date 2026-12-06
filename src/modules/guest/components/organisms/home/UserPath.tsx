import React from "react";
import { path1, path2, path3 } from "@/assets/images/images";
import PathCard, { PathItem } from "../../molecules/home/PathCard";

export default function UserPath() {
  let pathData: PathItem[] = [
    {
      id: 1,
      title: "اختيار العقار المناسب",
      description:
        "تصفح وتصفية أفضل الخيارات المتاحة لتعثر على العقار الذي يلبي احتياجاتك بدقة.",
      icon: path1,
    },
    {
      id: 2,
      title: "المعاينة والتواصل  مباشرة",
      description:
        "جدولة المواعيد لمعاينة العقار على الطبيعة والتواصل المباشر مع المالك لإتمام الاتفاق.",
      icon: path2,
    },
    {
      id: 3,
      title: "مراجعة الأوراق وتوقيع العقود",
      description:
        "فحص قانوني شامل للمستندات والوثائق الرسمية لضمان سلامة وإتمام عملية الشراء.",
      icon: path3,
    },
  ];

  return (
    <>
      <div className="mb-10 md:mx-8 mx-4">
        <div className="mb-3">
          <h2 className="font-bold text-[32px]">مسار المستخدم</h2>
          <p className="text-[22px] text-primary">
            حلول ذكية لكل احتياجاتك العقارية تحت سقف واحد
          </p>
        </div>

        <div className="flex flex-wrap gap-4 md:gap-6 lg:gap-8 lg:flex-nowrap">
          {pathData.map((item) => {
            return <PathCard key={item.id} cardData={item} />;
          })}
        </div>
      </div>
    </>
  );
}
