import PropertyCard from "../../molecules/favorite/PropertyCard";
import { Property } from "@/modules/guest/types/property.types";
import Emptystatefavoite from "./Emptystatefavoite";

interface Props {
  properties: Property[];
  onRemoveFavorite: (id: number) => void;
}

export default function PropertiesGrid({
  properties,
  onRemoveFavorite,
}: Props) {
  if (properties.length === 0) {
    return <Emptystatefavoite />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          onRemoveFavorite={onRemoveFavorite}
        />
      ))}
    </div>
  );
}
