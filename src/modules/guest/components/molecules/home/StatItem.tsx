export default function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="relative flex flex-1 flex-col items-center px-2 not-last:after:absolute not-last:after:end-0 not-last:after:top-2 not-last:after:h-10 not-last:after:w-px not-last:after:bg-secondary/65 md:px-[2.4vw]">
      <p dir="ltr" className="text-lg font-bold md:text-fluid-lg">{value}</p>
      <p className="text-sm whitespace-nowrap md:text-fluid">{label}</p>
    </div>
  );
}