import { path1, path2, path3 } from "@/assets/images/images";
import { PathItemTypes } from "../types/pathCardTypes";

export const pathData: PathItemTypes[] = [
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