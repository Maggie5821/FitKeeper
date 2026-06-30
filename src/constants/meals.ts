import type { MealType } from '@/types/domain';

export type MealDefinition = {
  type: MealType;
  label: string;
  shortLabel: string;
};

export const MEAL_DEFINITIONS: readonly MealDefinition[] = [
  { type: 'breakfast', label: '早餐', shortLabel: '早' },
  { type: 'lunch', label: '午餐', shortLabel: '午' },
  { type: 'dinner', label: '晚餐', shortLabel: '晚' },
  { type: 'snack', label: '加餐', shortLabel: '加' },
];

export const EMPTY_MEAL_TOTALS: Record<MealType, number> = {
  breakfast: 0,
  lunch: 0,
  dinner: 0,
  snack: 0,
};
