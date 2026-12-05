
import Image from "next/image";
import { Star, UserRound } from "lucide-react";
import type { Testimonial } from "@/modules/guest/types/testimonial";

type TestimonialCardProps = {
  testimonial: Testimonial;
  ratingLabel: string;
};

export default function TestimonialCard({
  testimonial,
  ratingLabel,
}: TestimonialCardProps) {
  return (
    <article className="relative min-h-[152px] w-full rounded-lg border border-primary font-sans">

      <div className="flex items-start gap-[15px] px-4 pt-4">

        {testimonial.image ? (
          <Image
            src={testimonial.image}
            alt=""
            width={32}
            height={32}
            className="size-8 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15">
            <UserRound className="size-4 text-blue-dark-hover" aria-hidden="true"/>
          </div>
        )}

        <div className="flex flex-col items-start">
          <h3 className="text-[14px] font-medium leading-[20px] text-blue-dark-hover">
            {testimonial.name}
          </h3>

          <div
            className="mt-[6px] flex items-center gap-[2.75px] text-[#A88B26]"
            role="img"
            aria-label={ratingLabel}
          >
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                aria-hidden="true"
                className={`size-[10px] ${
                  index < testimonial.rating
                    ? "fill-current"
                    : "fill-none"
                }`}
              />
            ))}
          </div>
        </div>

      </div>

      <p className="mt-[18px] pb-[28px] ps-5 pe-3 text-start text-[16px] font-normal leading-[24px] tracking-normal text-blue-dark-hover">
        {testimonial.comment}
      </p>

    </article>
  );
}
