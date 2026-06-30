export const calculateBmi = (heightCm: number, weightKg: number): number => {
  if (heightCm <= 0 || weightKg <= 0) {
    return 0;
  }

  const heightM = heightCm / 100;
  return Number((weightKg / (heightM * heightM)).toFixed(1));
};

export const getBmiLabel = (bmi: number): string => {
  if (bmi <= 0) {
    return '暂无';
  }
  if (bmi < 18.5) {
    return '偏轻';
  }
  if (bmi < 24) {
    return '标准';
  }
  if (bmi < 28) {
    return '偏高';
  }
  return '较高';
};
