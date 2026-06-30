import { describe, expect, it } from 'vitest';
import type { MealEntry } from '@/types/domain';
import { createCalorieSlogan, summarizeDailyNutrition } from '@/utils/nutrition';

const entries: MealEntry[] = [
  {
    id: '1',
    mealType: 'breakfast',
    foodName: '燕麦',
    calories: 340,
    date: '2026-06-30',
    source: 'manual',
  },
  {
    id: '2',
    mealType: 'lunch',
    foodName: '牛肉饭',
    calories: 560,
    date: '2026-06-30',
    source: 'manual',
  },
  {
    id: '3',
    mealType: 'dinner',
    foodName: '沙拉',
    calories: 430,
    date: '2026-06-29',
    source: 'manual',
  },
];

describe('nutrition utils', () => {
  it('summarizes calories by date and meal type', () => {
    const summary = summarizeDailyNutrition(entries, '2026-06-30');

    expect(summary.totalCalories).toBe(900);
    expect(summary.mealTotals.breakfast).toBe(340);
    expect(summary.mealTotals.lunch).toBe(560);
    expect(summary.mealTotals.dinner).toBe(0);
  });

  it('creates follow training slogan from independent stats', () => {
    expect(createCalorieSlogan(30, 2.5)).toBe('30 人跟着吃，平均减重 5 斤');
  });
});
