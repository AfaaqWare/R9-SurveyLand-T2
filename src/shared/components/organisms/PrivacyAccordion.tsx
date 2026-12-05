"use client";

import { useState } from "react";
import PrivacyAccordionItem from "../molucules/PrivacyAccordionItem";
import { useTranslations } from "next-intl";

function PrivacyAccordion() {
  const t = useTranslations("privacyPolicy.bottomSection");

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const titles = [
    t("title1"),
    t("title2"),
    t("title3"),
    t("title4"),
    t("title5"),
    t("title6"),
    t("title7"),
  ];
  return (
    <div className="container space-y-5">
      {titles.map((title, index) => {
        return (
          <PrivacyAccordionItem
            children="لا يوجد"
            key={index}
            text={title}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        );
      })}
    </div>
  );
}

export default PrivacyAccordion;
