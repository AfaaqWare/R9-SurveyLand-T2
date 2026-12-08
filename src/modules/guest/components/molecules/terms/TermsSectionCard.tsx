import { cn } from "@/lib/utils";

interface TermsSectionCardProps {
  number: string;
  title: string;
  body: string;
  className?: string;
}

export default function TermsSectionCard({
  number,
  title,
  body,
  className,
}: TermsSectionCardProps) {
  return (
    <article
      className={cn(
        "ds-bg-primary-300 ds-border-muted rounded-xl border px-5 py-5 sm:px-8 sm:py-6",
        className
      )}
    >
      <div className="flex items-baseline gap-3">
        <span className="ds-text-gold-dark text-base font-bold sm:text-lg">
          {number}
        </span>
        <h2 className="ds-text-blue-dark text-base font-bold sm:text-lg">
          {title}
        </h2>
      </div>
      <p className="ds-text-secondary mt-2.5 text-sm leading-relaxed sm:text-base">
        {body}
      </p>
    </article>
  );
}
