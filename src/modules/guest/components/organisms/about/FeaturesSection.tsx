import { Rectangle } from "@/assets/images/images";
import Card from "@/shared/components/molucules/Card";
import Image from "next/image";
import { useTranslations } from "next-intl";

function FeaturesSection() {
  const t = useTranslations("guest.about.features");

  return (
    <section className="w-full ds-bg-blue-dark ">
      <div className=" md:mx-20 px-4 ">
        <div className="grid grid-cols-1 lg:grid-cols-14  gap-10">
          <div className="lg:col-span-5 flex flex-col justify-center gap-10 md:py-20 py-10 ">
            <Card
              title={t("technology.title")}
              text={t("technology.description")}
            />
            <Card
              title={t("reach.title")}
              text={t("reach.description")}
            />
          </div>
          <div className="lg:col-span-4 relative min-h-80   lg:min-h-full">
            <Image
              src={Rectangle}
              alt={t("imageAlt")}
              fill
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center gap-10  md:py-20 py-10 ">
            <Card
              title={t("accuracy.title")}
              text={t("accuracy.description")}
            />
            <Card
              title={t("trust.title")}
              text={t("trust.description")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
