import type { UserProfile, WeightRecord } from '@/types/domain';
import { calculateBmi, getBmiLabel } from '@/utils/bmi';

export type HealthSnapshot = {
  currentWeightKg: number;
  bmi: number;
  bmiLabel: string;
  totalWeightChangeKg: number;
};

export const useHealthSnapshot = (
  profile: UserProfile | null,
  latestRecord: WeightRecord | null,
): HealthSnapshot | null => {
  if (!profile || !latestRecord) {
    return null;
  }

  const bmi = calculateBmi(profile.heightCm, latestRecord.weightKg);

  return {
    currentWeightKg: latestRecord.weightKg,
    bmi,
    bmiLabel: getBmiLabel(bmi),
    totalWeightChangeKg: Number((latestRecord.weightKg - profile.initialWeightKg).toFixed(1)),
  };
};
