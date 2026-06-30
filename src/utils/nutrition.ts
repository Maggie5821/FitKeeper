import { EMPTY_MEAL_TOTALS } from '@/constants/meals';
import type { DailyNutritionSummary, MealEntry } from '@/types/domain';

export const summarizeDailyNutrition = (
  entries: readonly MealEntry[],
  date: string,
): DailyNutritionSummary => {
  const mealTotals = entries
    .filter((entry) => entry.date === date)
    .reduce<Record<MealEntry['mealType'], number>>(
      (totals, entry) => ({
        ...totals,
        [entry.mealType]: totals[entry.mealType] + entry.calories,
      }),
      { ...EMPTY_MEAL_TOTALS },
    );

  return {
    date,
    mealTotals,
    totalCalories: Object.values(mealTotals).reduce((sum, value) => sum + value, 0),
  };
};

export const createCalorieSlogan = (followerCount: number, averageWeightLossKg: number): string =>
  `${followerCount} 人跟着吃，平均减重 ${Math.round(averageWeightLossKg * 2)} 斤`;
