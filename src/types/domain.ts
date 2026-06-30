export type ID = string;

export type CaloriePlanType = 'fat_loss' | 'maintain' | 'muscle_gain';

export type UserProfile = {
  id: ID;
  heightCm: number;
  initialWeightKg: number;
  plan: CaloriePlanType;
  createdAt: string;
};

export type WeightRecord = {
  id: ID;
  weightKg: number;
  date: string;
  note?: string;
  source: 'manual' | 'ai_recognition' | 'smart_scale';
};

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export type MealEntry = {
  id: ID;
  mealType: MealType;
  foodName: string;
  calories: number;
  date: string;
  note?: string;
  source: 'manual' | 'ai_image' | 'food_database' | 'auto_estimation';
};

export type DailyNutritionSummary = {
  date: string;
  totalCalories: number;
  mealTotals: Record<MealType, number>;
};

export type CommunityPostVisibility = 'private' | 'partial' | 'public';

export type FollowTrainingStats = {
  followerCount: number;
  averageWeightLossKg: number;
};
