"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { ApiAddFavorite } from "../api/favoriteapi";
import { AddFavoriteResponse } from "../types/favoite.types";

export function useAddFavorite() {
  return useApiMutation<string, AddFavoriteResponse>({
    mutationFn: ApiAddFavorite,
  });
}
