import StatItem from "@/modules/guest/components/molecules/home/hero/StatItem";

export const STATS = [
  { value: '15k+', label: 'عقار متاح' },
  { value: '500+', label: 'مشروع حصري' },
  { value: '120+', label: 'شريك معتمد' },
];

export default function StatsSection() {
  return (
    <section aria-label="المنصة في أرقام" className="mx-auto flex max-w-[700px] justify-center py-12 md:py-[4.7vw]">
      {STATS.map((s) => <StatItem key={s.label} {...s} />)}
    </section>
  );
}