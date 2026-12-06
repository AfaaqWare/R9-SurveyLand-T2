import type { Testimonial } from "@/modules/guest/types/testimonial";
import { ahmed, abdullah, azza } from "@/assets/images/images";

export function getTestimonials(
  t: (key: string) => string
): Testimonial[] {
  return [
    {
      id: 1,
      name: t("reviews.ahmed.name"),
      image: ahmed.src,
      rating: 5,
      comment: t("reviews.ahmed.comment"),
    },
    {
      id: 2,
      name: t("reviews.abdullah.name"),
      image: abdullah.src,
      rating: 5,
      comment: t("reviews.abdullah.comment"),
    },
    {
      id: 3,
      name: t("reviews.azza.name"),
      image: azza.src,
      rating: 5,
      comment: t("reviews.azza.comment"),
    },
  ];
}