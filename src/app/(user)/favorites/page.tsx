"use client";

import { useState } from "react";

import { mockProperties } from "@/modules/guest/utils/mockProperties";
import { PropertyFilterType } from "@/modules/guest/types/property.types";
import PropertyFilters from "@/modules/guest/components/molecules/favorite/PropertyFilters";
import PropertiesGrid from "@/modules/guest/components/organisms/favorite/PropertiesGrid";

function FavoritesPage() {
  const [selectedFilter, setSelectedFilter] =
    useState<PropertyFilterType>("all");

  const [favoriteIds, setFavoriteIds] = useState<number[]>(
    mockProperties.map((property) => property.id),
  );

  const favoriteProperties = mockProperties.filter((property) =>
    favoriteIds.includes(property.id),
  );

  const filteredProperties =
    selectedFilter === "all"
      ? favoriteProperties
      : favoriteProperties.filter(
          (property) => property.type === selectedFilter,
        );

  const handleRemoveFavorite = (id: number) => {
    setFavoriteIds((prev) => prev.filter((favoriteId) => favoriteId !== id));
  };

  return (
    <div className="container space-y-10">
      <PropertyFilters
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
        resultsCount={filteredProperties.length}
      />

      <PropertiesGrid
        properties={filteredProperties}
        onRemoveFavorite={handleRemoveFavorite}
      />
    </div>
  );
}

export default FavoritesPage;
