import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { UserProfile, WeightRecord } from '@/types/domain';
import { useHealthSnapshot } from '@/hooks/useHealthSnapshot';

const profile: UserProfile = {
  id: 'profile',
  heightCm: 172,
  initialWeightKg: 70,
  plan: 'fat_loss',
  createdAt: '2026-06-30T00:00:00.000Z',
};

const latestRecord: WeightRecord = {
  id: 'record',
  weightKg: 68.5,
  date: '2026-06-30',
  source: 'manual',
};

describe('useHealthSnapshot', () => {
  it('builds derived health metrics', () => {
    const { result } = renderHook(() => useHealthSnapshot(profile, latestRecord));

    expect(result.current).toEqual({
      currentWeightKg: 68.5,
      bmi: 23.2,
      bmiLabel: '标准',
      totalWeightChangeKg: -1.5,
    });
  });
});
