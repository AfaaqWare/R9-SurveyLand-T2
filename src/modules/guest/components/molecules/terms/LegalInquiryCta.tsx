import { useTranslations } from "next-intl";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";

interface LegalInquiryCtaProps {
  className?: string;
}

export default function LegalInquiryCta({ className }: LegalInquiryCtaProps) {
  const t = useTranslations("guest.terms.cta");

  return (
    <section className={cn("ds-container pt-2 sm:pt-4", className)}>
      <div className="mx-auto flex max-w-3xl flex-col items-center rounded-2xl bg-[var(--blue-normal)] px-6 py-8 text-center sm:px-10 sm:py-10">
        <h2 className="text-base font-bold text-[var(--blue-light-active)] sm:text-lg">
          {t("title")}
        </h2>
        <p className="mt-2 text-xs text-white/80 sm:text-sm">
          {t("description")}
        </p>
        <Button
          size="lg"
          className="mt-6 h-10 rounded-lg bg-[var(--blue-light)] px-8 text-sm font-bold text-[var(--blue-dark)] hover:bg-[var(--blue-light-hover)]"
        >
          {t("button")}
        </Button>
      </div>
    </section>
  );
}
