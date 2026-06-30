import { request } from '@/services/request';
import { createId, readMockDb, writeMockDb } from '@/services/mockDb';
import { updateOfflineCache } from '@/services/offlineCache';
import type { ApiMode, ApiResult } from '@/types/api';
import type { MealEntry, MealType, UserProfile, WeightRecord } from '@/types/domain';
import { trackEvent } from '@/utils/analytics';
import { getTodayDate } from '@/utils/date';

type CreateProfileInput = Pick<UserProfile, 'heightCm' | 'initialWeightKg' | 'plan'>;
type CreateWeightRecordInput = Pick<WeightRecord, 'weightKg' | 'date' | 'note'>;
type CreateMealEntryInput = {
  mealType: MealType;
  foodName: string;
  calories: number;
  date: string;
  note?: string;
};

const API_MODE: ApiMode = import.meta.env.VITE_API_MODE === 'real' ? 'real' : 'mock';

const unwrap = async <T>(promise: Promise<{ data: ApiResult<T> }>): Promise<T> => {
  const response = await promise;
  return response.data.data;
};

const createMockApi = () => ({
  async getProfile(): Promise<UserProfile | null> {
    return readMockDb().profile;
  },

  async createProfile(input: CreateProfileInput): Promise<UserProfile> {
    const db = readMockDb();
    const profile: UserProfile = {
      id: createId('profile'),
      heightCm: input.heightCm,
      initialWeightKg: input.initialWeightKg,
      plan: input.plan,
      createdAt: new Date().toISOString(),
    };

    const firstRecord: WeightRecord = {
      id: createId('weight'),
      weightKg: input.initialWeightKg,
      date: getTodayDate(),
      source: 'manual',
    };

    const nextDb = {
      ...db,
      profile,
      weightRecords: [firstRecord, ...db.weightRecords],
    };

    writeMockDb(nextDb);
    updateOfflineCache(nextDb.weightRecords, nextDb.mealEntries);
    trackEvent('profile_created', { plan: input.plan });
    return profile;
  },

  async listWeightRecords(): Promise<WeightRecord[]> {
    return readMockDb().weightRecords;
  },

  async createWeightRecord(input: CreateWeightRecordInput): Promise<WeightRecord> {
    const db = readMockDb();
    const record: WeightRecord = {
      id: createId('weight'),
      weightKg: input.weightKg,
      date: input.date,
      note: input.note,
      source: 'manual',
    };
    const nextDb = { ...db, weightRecords: [record, ...db.weightRecords] };

    writeMockDb(nextDb);
    updateOfflineCache(nextDb.weightRecords, nextDb.mealEntries);
    trackEvent('weight_record_created', { weightKg: record.weightKg });
    return record;
  },

  async listMealEntries(date?: string): Promise<MealEntry[]> {
    const entries = readMockDb().mealEntries;
    return date ? entries.filter((entry) => entry.date === date) : entries;
  },

  async createMealEntry(input: CreateMealEntryInput): Promise<MealEntry> {
    const db = readMockDb();
    const entry: MealEntry = {
      id: createId('meal'),
      mealType: input.mealType,
      foodName: input.foodName,
      calories: input.calories,
      date: input.date,
      note: input.note,
      source: 'manual',
    };
    const nextDb = { ...db, mealEntries: [entry, ...db.mealEntries] };

    writeMockDb(nextDb);
    updateOfflineCache(nextDb.weightRecords, nextDb.mealEntries);
    trackEvent('meal_entry_created', { mealType: entry.mealType, calories: entry.calories });
    return entry;
  },
});

const createRealApi = () => ({
  getProfile: () => unwrap<UserProfile | null>(request.get('/profile')),
  createProfile: (input: CreateProfileInput) =>
    unwrap<UserProfile>(request.post('/profile', input)),
  listWeightRecords: () => unwrap<WeightRecord[]>(request.get('/weight-records')),
  createWeightRecord: (input: CreateWeightRecordInput) =>
    unwrap<WeightRecord>(request.post('/weight-records', input)),
  listMealEntries: (date?: string) =>
    unwrap<MealEntry[]>(request.get('/meal-entries', { params: { date } })),
  createMealEntry: (input: CreateMealEntryInput) =>
    unwrap<MealEntry>(request.post('/meal-entries', input)),
});

export const fitkeeperApi = API_MODE === 'mock' ? createMockApi() : createRealApi();
