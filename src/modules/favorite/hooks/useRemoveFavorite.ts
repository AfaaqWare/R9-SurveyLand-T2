"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { ApiRemoveFavorite } from "../api/favoriteapi";

export function useRemoveFavorite() {
  const queryClient = useQueryClient();

  return useApiMutation<string, void>({
    mutationFn: ApiRemoveFavorite,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["favorites"],
        });
      },
    },
  });
}
