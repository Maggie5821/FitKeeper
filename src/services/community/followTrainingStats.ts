import type { FollowTrainingStats } from '@/types/domain';
import { createCalorieSlogan } from '@/utils/nutrition';

export type FollowTrainingSnapshot = {
  followerWeights: readonly {
    startWeightKg: number;
    currentWeightKg: number;
  }[];
};

export const calculateFollowTrainingStats = (
  snapshot: FollowTrainingSnapshot,
): FollowTrainingStats => {
  const followerCount = snapshot.followerWeights.length;

  if (followerCount === 0) {
    return {
      followerCount: 0,
      averageWeightLossKg: 0,
    };
  }

  const totalLoss = snapshot.followerWeights.reduce(
    (sum, item) => sum + Math.max(0, item.startWeightKg - item.currentWeightKg),
    0,
  );

  return {
    followerCount,
    averageWeightLossKg: Number((totalLoss / followerCount).toFixed(1)),
  };
};

export const createFollowTrainingSlogan = (stats: FollowTrainingStats): string =>
  createCalorieSlogan(stats.followerCount, stats.averageWeightLossKg);
