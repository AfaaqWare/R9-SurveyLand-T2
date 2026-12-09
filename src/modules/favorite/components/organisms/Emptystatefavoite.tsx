import Text from "@/shared/components/atoms/Text";
import { SearchAlert } from "lucide-react";
import { useTranslations } from "next-intl";

function Emptystatefavoite() {
  const t = useTranslations("user.favorites.empty-properties");
  return (
    <div className="border-2 border-dashed  ds-border-primary ds-radius-lg flex flex-col justify-center items-center py-16 text-center">
      <SearchAlert size={50} />
      <Text size="lg" weight="bold" color="primary">
        {t("title")}
      </Text>
    </div>
  );
}

export default Emptystatefavoite;
