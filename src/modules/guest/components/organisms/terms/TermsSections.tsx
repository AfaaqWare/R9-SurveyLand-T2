import { useTranslations } from "next-intl";
import { TermsSectionsData } from "@/modules/guest/utils/TermsSectionsData";
import TermsSectionCard from "@/modules/guest/components/molecules/terms/TermsSectionCard";
import { cn } from "@/lib/utils";

interface TermsSectionsProps {
  className?: string;
}

export default function TermsSections({ className }: TermsSectionsProps) {
  const t = useTranslations("guest.terms.sections");

  return (
    <section className={cn("ds-container py-8 sm:py-10", className)}>
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:gap-5">
        {TermsSectionsData.map(({ number, key }) => (
          <TermsSectionCard
            key={key}
            number={number}
            title={t(`${key}.title`)}
            body={t(`${key}.body`)}
          />
        ))}
      </div>
    </section>
  );
}
