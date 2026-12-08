import { getTranslations } from "next-intl/server";
import { Button } from "@/shared/components/ui/button";

export default async function AboutContact() {
  const t = await getTranslations("guest.about.contact");

  return (
    <section className="ds-bg-blue-light px-4 py-12 md:px-6 md:py-8">
      <div className="mx-auto flex h-82 w-225.5 max-w-full flex-col items-center justify-center rounded-3xl bg-transparent px-6 py-14 text-center shadow-[0_12px_20px_rgba(0,0,0,0.35)]">
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-blue-dark md:text-3xl">
            {t("title")}
          </h2>
          <p className="text-md text-blue-dark md:text-base">
            {t("description")}
          </p>
        </div>
        <div dir="ltr" className="mt-12 flex flex-col items-center gap-12 sm:flex-row">
          <Button dir="rtl" size="lg" className="h-12 min-w-44 rounded-x bg-blue-dark px-8 text-white hover:bg-blue-dark/90 font-bold">
            {t("addProperty")}
          </Button>
          <Button dir="rtl" size="lg" variant="outline" className="h-12 min-w-36 rounded-x border-transparent bg-(--blue-light) px-8 text-blue-dark hover:bg-blue-light/80 font-bold">
            {t("contactUs")}
          </Button>
        </div>
      </div>
    </section>
  );
}