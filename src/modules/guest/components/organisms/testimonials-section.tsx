
import TestimonialCard from "../molecules/testimonial-card";
import { Button } from "@/shared/components/ui/button";
import type { Testimonial } from "@/modules/guest/types/testimonial";
import { useTranslations } from "next-intl";


export default function TestimonialsSection() {
  const t = useTranslations("guest.home.testimonials");
  const testimonials: Testimonial[] = [
  {
    id: 1,
    name: t("reviews.ahmed.name"),
    image: "/assets/images/testimonials/ahmed.png",
    rating: 5,
    comment: t("reviews.ahmed.comment"),
  },
  {
    id: 2,
    name: t("reviews.abdullah.name"),
    image: "/assets/images/testimonials/abdullah.png",
    rating: 5,
    comment: t("reviews.abdullah.comment"),
  },
  {
    id: 3,
    name: t("reviews.azza.name"),
    image: "/assets/images/testimonials/azza.png",
    rating: 5,
    comment: t("reviews.azza.comment"),
  },
];
  return (
    <section className="w-full bg-(--gold-light) pt-7 pb-[46px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">

         <div className="mx-auto flex max-w-[614px] flex-col items-center gap-[22px] text-center">

          <h2 className="text-[30px] font-bold leading-[38px] tracking-normal text-blue-dark-hover md:text-[40px] md:leading-[48px]">
            {t("title")}
          </h2>

          <p className="w-full text-[18px] font-semibold leading-[26px] tracking-normal text-blue-dark-hover md:text-[24px] md:leading-[24px]">
            {t("description")}
          </p>

          <Button
            variant="ghost"
            className="h-[48px] w-[200px] rounded-[12px] font-sans text-[18px] font-bold leading-[24px] tracking-normal text-blue-dark-hover disabled:opacity-100"
            disabled
          >
            {t("writeReview")}
          </Button>
        </div>

        <div className="mx-auto mt-[38px] grid w-full max-w-[1230px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-9">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              ratingLabel={t("ratingLabel", { rating: testimonial.rating })}
            />
          ))}
        </div>

      </div>

    </section>
  );
}
