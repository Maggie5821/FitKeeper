import type { MealEntry, MealType } from '@/types/domain';

export type FoodRecognitionInput = {
  imageFile: File;
  mealType: MealType;
  date: string;
};

export type FoodRecognitionResult = {
  foodName: string;
  estimatedWeightGram?: number;
  estimatedCalories: number;
  confidence: number;
};

export type AiNutritionGateway = {
  recognizeFood: (input: FoodRecognitionInput) => Promise<FoodRecognitionResult>;
  suggestNextMeal: (recentEntries: readonly MealEntry[]) => Promise<string>;
};

export const createUnavailableAiNutritionGateway = (): AiNutritionGateway => ({
  recognizeFood: async () => {
    throw new Error('AI food recognition is not connected yet.');
  },
  suggestNextMeal: async () => {
    throw new Error('AI meal suggestion is not connected yet.');
  },
});
