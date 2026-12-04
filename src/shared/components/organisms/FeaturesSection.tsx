import { images } from "@/assets/images/images";
import Card from "@/shared/components/molucules/Card";
import Image from "next/image";

function FeaturesSection() {
  return (
    <section dir="rtl" className="w-full ds-bg-blue-dark ">
      <div className=" md:mx-20 px-4 ">
        <div className="grid grid-cols-1 lg:grid-cols-14  gap-10">
          <div className="lg:col-span-5 flex flex-col justify-center gap-10 md:py-20 py-10 ">
            <Card
              title="الابتكار التقني"
              text="نستخدم أحدث تقنيات الذكاء الاصطناعي والخرائط التفاعلية لتجربة بحث استثنائية."
            />
            <Card
              title="الانتشار الواسع"
              text="نغطي جميع محافظات مصر ونسعى للتوسع في السوق العربي."
            />
          </div>
          <div className="lg:col-span-4 relative min-h-80   lg:min-h-full">
            <Image
              src={images.Rectangle}
              alt="مباني سكنية"
              fill
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center gap-10  md:py-20 py-10 ">
            <Card
              title="الدقة والشفافية"
              text="نؤمن بأن كل معاملة عقارية تستحق معلومات دقيقة وشفافة بلا مفاجآت."
            />
            <Card
              title="الثقة والأمان"
              text="نوثّق كل عقار ونتحقق من الملاك لضمان أعلى مستوى من الأمان لمستخدمينا."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
