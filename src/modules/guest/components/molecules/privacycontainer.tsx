import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

type Props = {
  title: string;
  icon?: ReactNode;
};

export default function Privacycontainer({ title, icon }: Props) {
  const t = useTranslations("privacy");

  return (
    <div className="flex items-center gap-2 rounded-lg border ds-border-chip ds-bg-chip px-4 py-3 text-sm ds-text-blue-dark">
     {icon}
      <h3 className="text-medium font-medium">{t(title)}</h3>
      
    </div>
  );
}