export default function HeroIntro() {
  return (
    <div className="flex w-[90%] max-w-[708px] flex-col items-center gap-2 rounded-md border border-white/15 bg-blue-dark/65 px-4 py-5 text-center md:w-[49%] md:px-[1.9vw] md:py-[1.4vw]">
      <p className="rounded-[14px] bg-badge/35 px-4 py-0.5 text-sm font-semibold text-blue-light md:text-fluid">
        المنصة العقارية الرائدة في مصر
      </p>
      <p className="text-sm font-bold text-gold-normal md:text-fluid">
        نقدم لك تجربة بحث عقارية متكاملة تجمع بين التكنولوجيا المتقدمة والخبرة المحلية لمساعدتك في العثور على المكان المثالي.
      </p>
    </div>
  );
}