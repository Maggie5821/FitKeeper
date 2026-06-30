import { describe, expect, it } from 'vitest';
import { calculateBmi, getBmiLabel } from '@/utils/bmi';

describe('bmi utils', () => {
  it('calculates bmi with one decimal place', () => {
    expect(calculateBmi(172, 68.5)).toBe(23.2);
  });

  it('returns readable bmi labels', () => {
    expect(getBmiLabel(23.1)).toBe('标准');
    expect(getBmiLabel(28.1)).toBe('较高');
  });
});
