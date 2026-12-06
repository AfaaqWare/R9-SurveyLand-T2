import Text from "@/shared/components/atoms/Text";
import { Button } from "@/shared/components/ui/button";
import { useTranslations } from "next-intl";

export default function DataRights() {
  const t = useTranslations("privacyPolicy.dataRights");

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-50 border ds-border-primary ds-bg-primary-300 ds-radius-md p-5 md:p-10 my-5 md:mx-10">
        <div className="w-full md:w-1/2 space-y-3">
          <Text weight="bold">{t("title")}</Text>

          <Text size="sm" weight="medium" color="secondary">
            {t("description")}
          </Text>
        </div>

        <div className="w-full md:w-1/2 flex flex-col gap-5">
          <Button variant="secondary" className="ds-radius-md py-5">
            {t("downloadButton")}
          </Button>

          <Button variant="outline" className="ds-radius-md py-5">
            {t("deleteButton")}
          </Button>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-center items-center mt-5">
        <Text weight="medium">{t("text")}</Text>
        <Text weight="bold" color="primary">
          {t("email")}
        </Text>
      </div>
    </>
  );
}
