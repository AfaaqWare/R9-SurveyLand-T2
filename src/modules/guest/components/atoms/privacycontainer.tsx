import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

type Props = {
  title: string;
  icon?: ReactNode;
};

export default function Privacycontainer({ title, icon }: Props) {
  const t = useTranslations("privacy");

  return (
    <div className="flex items-center gap-2 rounded-lg border border-[#E4D6A8] bg-[#F4EFE6] px-4 py-3 text-sm text-[#1C2638]">
       {icon}
      <h3>{t(title)}</h3>
     
    </div>
  );
}
