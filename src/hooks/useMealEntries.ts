import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fitkeeperApi } from '@/services/fitkeeperApi';
import type { MealType } from '@/types/domain';
import { summarizeDailyNutrition } from '@/utils/nutrition';

export type CreateMealEntryForm = {
  mealType: MealType;
  foodName: string;
  calories: number;
  date: string;
  note?: string;
};

export const useMealEntries = (date: string) => {
  const queryClient = useQueryClient();
  const entriesQuery = useQuery({
    queryKey: ['mealEntries', date],
    queryFn: () => fitkeeperApi.listMealEntries(date),
  });

  const createEntryMutation = useMutation({
    mutationFn: (input: CreateMealEntryForm) => fitkeeperApi.createMealEntry(input),
    onSuccess: async (_entry, variables) => {
      await queryClient.invalidateQueries({ queryKey: ['mealEntries', variables.date] });
    },
  });

  const entries = entriesQuery.data ?? [];

  return {
    entries,
    summary: summarizeDailyNutrition(entries, date),
    isLoading: entriesQuery.isLoading,
    createEntry: createEntryMutation.mutateAsync,
    isCreatingEntry: createEntryMutation.isPending,
  };
};
