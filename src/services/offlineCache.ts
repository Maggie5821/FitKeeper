import { OFFLINE_CACHE_DAYS, STORAGE_KEYS } from '@/constants/storage';
import type { MealEntry, WeightRecord } from '@/types/domain';
import { isWithinDays } from '@/utils/date';
import { readJson, writeJson } from '@/utils/storage';

export type OfflineCache = {
  updatedAt: string;
  weightRecords: WeightRecord[];
  mealEntries: MealEntry[];
};

const EMPTY_CACHE: OfflineCache = {
  updatedAt: '',
  weightRecords: [],
  mealEntries: [],
};

export const updateOfflineCache = (
  weightRecords: readonly WeightRecord[],
  mealEntries: readonly MealEntry[],
): void => {
  const cache: OfflineCache = {
    updatedAt: new Date().toISOString(),
    weightRecords: weightRecords.filter((record) => isWithinDays(record.date, OFFLINE_CACHE_DAYS)),
    mealEntries: mealEntries.filter((entry) => isWithinDays(entry.date, OFFLINE_CACHE_DAYS)),
  };

  writeJson(STORAGE_KEYS.offlineCache, cache);
};

export const readOfflineCache = (): OfflineCache =>
  readJson<OfflineCache>(STORAGE_KEYS.offlineCache, EMPTY_CACHE);
