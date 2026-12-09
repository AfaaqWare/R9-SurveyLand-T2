import Text from "@/shared/components/atoms/Text";
import { Button } from "@/shared/components/ui/button";
import { useTranslations } from "next-intl";
import type { PropertyFilterType } from "@/modules/favorite/types/property.types";

interface Props {
  selectedFilter: PropertyFilterType;
  onFilterChange: (filter: PropertyFilterType) => void;
  resultsCount: number;
}

function PropertyFilters({
  selectedFilter,
  onFilterChange,
  resultsCount,
}: Props) {
  const filters = [
    { value: "all", label: "all" },
    { value: "apartment", label: "apartments" },
    { value: "villa", label: "villas" },
    { value: "office", label: "offices" },
  ] as const;

  const t = useTranslations("user.favorites.property-filters");

  return (
    <div className="flex flex-col md:flex-row justify-between items-center">
      <div className="flex items-center gap-3 *:py-5 *:px-5">
        {filters.map((filter) => (
          <Button
            key={filter.value}
            variant={selectedFilter === filter.value ? "secondary" : "outline"}
            onClick={() => onFilterChange(filter.value)}
          >
            {t(filter.label)}
          </Button>
        ))}
      </div>
      <Text size="md">
        {resultsCount} {t("resultsCount")}
      </Text>
    </div>
  );
}

export default PropertyFilters;
