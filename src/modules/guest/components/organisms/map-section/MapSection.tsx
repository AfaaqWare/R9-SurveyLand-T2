import Image from "next/image";
import { Button } from "@/shared/components/ui/button";
import { TrendingUp, Navigation } from "lucide-react";
import { mapSectionImage } from "@/assets/images/images";

export default function MapSection() {
  return (
    <section className="px-4 md:px-10 py-5">
      <div className="flex flex-col md:flex-row items-center gap-4 rounded-2xl bg-[#f5f2e8] p-6 md:p-10">
        <div className=" flex flex-col gap-4 w-full md:w-1/2 ">
          <div className="flex flex-col gap-4 ">
            <Button
              variant="default"
              size="sm"
              className="font-bold text-xs text-secondary font-sans px-3 py-4 w-fit bg-[#efe6c4] "
            >
              جديد وحصرى
            </Button>

            <h2 className="font-heading  text-2xl font-bold   ">
              ابحث بالخريطة التفاعلية
            </h2>
            <p className="font-sans font-medium max-w-md  text-muted-foreground">
              اكتشف الأحياء الواعدة وقارن بين الأسعار في مناطقك المفضلة مباشرة
              عبر خريطتنا الذكية المحدثة لحظياً.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className=" flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#b9a666]">
                <Navigation className="size-4 text-[#1c2638]" />
              </span>
              <div>
                <h3 className="font-heading text-base font-bold  ">
                  تحديد المواقع بدقة
                </h3>
                <p className=" text-[#6f643d] text-sm">
                  اعثر على الخدمات القريبة مثل المدارس والمستشفيات
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#b9a666]">
                <TrendingUp className="size-4 text-[#1c2638] " />
              </span>
              <div>
                <h3 className="font-heading text-base font-bold  ">
                  تحليلات أسعار الحي
                </h3>
                <p className="text-[#6f643d] text-sm ">
                  رسم بياني يوضح تطور أسعار المتر في كل حي.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="lg"
              className="font-sans font-bold text-[#1c2638] border-primary px-5 w-fit  "
            >
              تفعيل الموقع
            </Button>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <Image
            className="w-full h-auto aspect-17/10 object-cover rounded-xl"
            src={mapSectionImage}
            alt="البحث بالخريطة التفاعلية"
          />
        </div>
      </div>
    </section>
  );
}
