import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface TermsIntroNoteProps {
  className?: string;
}

export default function TermsIntroNote({ className }: TermsIntroNoteProps) {
  const t = useTranslations("guest.terms");

  return (
    <section className={cn("ds-container pt-8 sm:pt-12", className)}>
      <div className="ds-bg-primary-300 ds-shadow-sm mx-auto max-w-3xl rounded-lg border-s-4 border-[var(--gold-normal)] px-5 py-4 sm:px-7 sm:py-5">
        <p className="ds-text-primary text-sm leading-relaxed sm:text-base">
          {t("intro")}
        </p>
      </div>
    </section>
  );
}
