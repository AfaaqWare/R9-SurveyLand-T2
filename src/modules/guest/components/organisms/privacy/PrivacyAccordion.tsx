"use client";

import { useState } from "react";
import PrivacyAccordionItem from "../../molecules/privacy/PrivacyAccordionItem";
import { useTranslations } from "next-intl";

function PrivacyAccordion() {
  const t = useTranslations("privacyPolicy.bottomSection");

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const sections = [
    { title: t("title1"), description: t("description1") },
    { title: t("title2"), description: t("description2") },
    { title: t("title3"), description: t("description3") },
    { title: t("title4"), description: t("description4") },
    { title: t("title5"), description: t("description5") },
    { title: t("title6"), description: t("description6") },
    { title: t("title7"), description: t("description7") },
  ];
  return (
    <div className="container space-y-5">
      {sections.map(({ title, description }, index) => {
        return (
          <PrivacyAccordionItem
            key={index}
            text={title}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          >
            {description}
          </PrivacyAccordionItem>
        );
      })}
    </div>
  );
}

export default PrivacyAccordion;
