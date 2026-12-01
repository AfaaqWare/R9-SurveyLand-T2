import Image from "next/image";
import { cn } from "@/lib/utils";

const HERO = {
  title: ["نُعيد تشكيل تجربة", "البحث العقاري في مصر"],
  description: [
    "هدفنا : أن يجد كل مصري منزل أحلامه بسهولة وأمان.",
    "اليوم نفخر بخدمة أكثر من 120 ألف مستخدم شهرياً.",
  ],
} as const;

const STATS = [
  { value: "+100,000", label: "مستخدم نشط" },
  { value: "+50,000", label: "عقار مدرج" },
  { value: "+500", label: "وكيل عقاري" },
  { value: "5", label: "سنوات خبرة" },
] as const;

interface AboutHeroProps {
  imageSrc?: string;
  className?: string;
}

export default function AboutHero({
  imageSrc = "/assets/images/about-hero.jpg",
  className,
}: AboutHeroProps) {
  return (
    <section dir="rtl" className={cn("ds-bg relative w-full", className)}>
      <div className="relative isolate overflow-hidden bg-linear-to-br from-[var(--blue-dark)] via-[var(--blue-normal)] to-[var(--blue-darker)]">
        {imageSrc && (
          <Image
            src={imageSrc}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover"
          />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/10" />

        <div className="mx-auto flex min-h-[320px] max-w-7xl flex-col justify-start px-4 pt-12 pb-28 sm:px-8 sm:pt-16 sm:pb-32 md:min-h-[400px] lg:px-12">
          <div className="max-w-xl text-start">
            <h1 className="text-3xl leading-snug font-bold text-white sm:text-4xl lg:text-5xl">
              {HERO.title[0]}
              <br />
              {HERO.title[1]}
            </h1>
            <p className="mt-5 text-sm leading-relaxed font-medium text-white sm:text-base lg:text-lg">
              {HERO.description[0]}
              <br className="hidden sm:block" /> {HERO.description[1]}
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-20 max-w-5xl px-4 pb-8 sm:-mt-16 sm:px-8">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {STATS.map(({ value, label }) => (
            <li
              key={label}
              className="ds-bg-form ds-shadow-sm flex flex-col items-center justify-center rounded-2xl px-3 py-4 text-center sm:py-5"
            >
              <span className="text-xl font-bold text-[var(--gold-dark)] sm:text-2xl lg:text-3xl">
                {value}
              </span>
              <span className="ds-text-primary mt-1 text-xs sm:text-sm">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
