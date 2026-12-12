import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { FavoritePropertyResponse } from "../types/favoite.types";
import { ApiFavoriteProperty } from "../api/favoriteapi";

export function useFavorites() {
  return useApiQuery<FavoritePropertyResponse>({
    queryKey: ["favorites"],
    queryFn: ApiFavoriteProperty,
  });
}
