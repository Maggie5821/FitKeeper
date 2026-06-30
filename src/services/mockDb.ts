import { STORAGE_KEYS } from '@/constants/storage';
import type { MealEntry, UserProfile, WeightRecord } from '@/types/domain';
import { readJson, writeJson } from '@/utils/storage';

export type MockDb = {
  profile: UserProfile | null;
  weightRecords: WeightRecord[];
  mealEntries: MealEntry[];
};

const EMPTY_DB: MockDb = {
  profile: null,
  weightRecords: [],
  mealEntries: [],
};

export const readMockDb = (): MockDb => readJson<MockDb>(STORAGE_KEYS.mockDb, EMPTY_DB);

export const writeMockDb = (db: MockDb): void => {
  writeJson(STORAGE_KEYS.mockDb, db);
};

export const createId = (prefix: string): string =>
  `${prefix}_${Date.now().toString(36)}_${crypto.randomUUID()}`;
