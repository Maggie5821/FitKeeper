import type { CaloriePlanType } from '@/types/domain';

export const APP_NAME = '表管我';
export const APP_EN_NAME = 'FitKeeper';

export const CALORIE_PLAN_LABELS: Record<CaloriePlanType, string> = {
  fat_loss: '减脂',
  maintain: '保持',
  muscle_gain: '增肌',
};

export const DAILY_TARGET_BY_PLAN: Record<CaloriePlanType, number> = {
  fat_loss: 1600,
  maintain: 2000,
  muscle_gain: 2400,
};
