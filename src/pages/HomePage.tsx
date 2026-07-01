import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MealEntrySheet } from '@/components/MealEntrySheet';
import { ProfileSetupSheet } from '@/components/ProfileSetupSheet';
import { WeightRecordSheet } from '@/components/WeightRecordSheet';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { APP_NAME, CALORIE_PLAN_LABELS, DAILY_TARGET_BY_PLAN } from '@/constants/app';
import { MEAL_DEFINITIONS } from '@/constants/meals';
import { useHealthSnapshot } from '@/hooks/useHealthSnapshot';
import { useMealEntries } from '@/hooks/useMealEntries';
import { useProfile } from '@/hooks/useProfile';
import { useWeightRecords } from '@/hooks/useWeightRecords';
import type { MealType } from '@/types/domain';
import { getTodayDate } from '@/utils/date';

export const HomePage = (): JSX.Element => {
  const today = useMemo(() => getTodayDate(), []);
  const [isProfileSheetOpen, setProfileSheetOpen] = useState(false);
  const [isWeightSheetOpen, setWeightSheetOpen] = useState(false);
  const [activeMealType, setActiveMealType] = useState<MealType | null>(null);

  const { profile, isLoading, createProfile, isCreatingProfile } = useProfile();
  const { latestRecord, createRecord, isCreatingRecord } = useWeightRecords();
  const { summary, createEntry, isCreatingEntry } = useMealEntries(today);
  const snapshot = useHealthSnapshot(profile, latestRecord);
  const targetCalories = profile ? DAILY_TARGET_BY_PLAN[profile.plan] : 0;

  if (isLoading) {
    return (
      <div className="grid min-h-dvh place-items-center px-6 text-center font-semibold text-ink/70">
        正在准备你的记录
      </div>
    );
  }

  if (!profile || !snapshot) {
    return (
      <>
        <section className="grid min-h-dvh place-items-center px-6 text-center">
          <IconButton
            label="新增用户数据"
            icon={<Plus size={22} />}
            className="absolute right-5 top-5"
            onClick={() => setProfileSheetOpen(true)}
          />
          <div className="grid gap-4">
            <p className="text-xl font-semibold text-ink/70">欢迎来到</p>
            <h2 className="text-6xl font-black text-ink">{APP_NAME}</h2>
            <Button
              icon={<Plus size={18} />}
              onClick={() => setProfileSheetOpen(true)}
              className="mt-4"
            >
              新增用户数据
            </Button>
          </div>
        </section>
        <ProfileSetupSheet
          isOpen={isProfileSheetOpen}
          isSubmitting={isCreatingProfile}
          onSubmit={createProfile}
          onClose={() => setProfileSheetOpen(false)}
        />
      </>
    );
  }

  return (
    <>
      <div className="h-dvh snap-y snap-mandatory overflow-y-auto scroll-smooth">
        <section className="relative flex min-h-dvh snap-start flex-col justify-center px-5 pt-20">
          <IconButton
            label="新增记录"
            icon={<Plus size={22} />}
            className="absolute right-5 top-5"
            onClick={() => setWeightSheetOpen(true)}
          />
          <div className="grid gap-5">
            <div>
              <p className="text-sm font-semibold text-ink/50">当前体重</p>
              <p className="mt-2 text-7xl font-black leading-none">
                {snapshot.currentWeightKg}
                <span className="ml-1 text-2xl">kg</span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white/80 p-4 shadow-soft ring-1 ring-ink/5">
                <p className="text-sm font-semibold text-ink/50">BMI</p>
                <p className="mt-2 text-4xl font-black">{snapshot.bmi}</p>
                <p className="mt-1 text-sm text-leaf">{snapshot.bmiLabel}</p>
              </div>
              <div className="rounded-lg bg-white/80 p-4 shadow-soft ring-1 ring-ink/5">
                <p className="text-sm font-semibold text-ink/50">方案</p>
                <p className="mt-2 text-2xl font-black">{CALORIE_PLAN_LABELS[profile.plan]}</p>
                <p className="mt-1 text-sm text-ink/60">目标 {targetCalories} kcal</p>
              </div>
            </div>
            <div className="rounded-lg bg-ink p-4 text-white">
              <p className="text-sm text-white/60">总变化</p>
              <p className="mt-1 text-3xl font-black">
                {snapshot.totalWeightChangeKg > 0 ? '+' : ''}
                {snapshot.totalWeightChangeKg} kg
              </p>
            </div>
          </div>
        </section>

        <section className="flex min-h-dvh snap-start flex-col justify-center px-5 py-20">
          <div className="grid gap-5">
            <div>
              <p className="text-sm font-semibold text-ink/50">今日摄入热量</p>
              <p className="mt-2 text-6xl font-black leading-none">
                {summary.totalCalories}
                <span className="ml-1 text-xl">kcal</span>
              </p>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/70">
              <div
                className="h-full rounded-full bg-leaf transition-all"
                style={{
                  width: `${Math.min(100, (summary.totalCalories / targetCalories) * 100)}%`,
                }}
              />
            </div>
            <div className="grid gap-3">
              {MEAL_DEFINITIONS.filter((meal) => meal.type !== 'snack').map((meal) => {
                const calories = summary.mealTotals[meal.type];
                return (
                  <Button
                    key={meal.type}
                    type="button"
                    variant="secondary"
                    className="min-h-20 justify-between px-5 text-left text-xl"
                    onClick={() => setActiveMealType(meal.type)}
                  >
                    <span>{meal.label}</span>
                    {calories > 0 ? <span className="text-base">{calories} kcal</span> : null}
                  </Button>
                );
              })}
              <button
                type="button"
                aria-label="添加加餐"
                className="grid min-h-20 place-items-center rounded-lg border-2 border-dashed border-ink/20 bg-white/50 text-ink transition active:scale-[0.98]"
                onClick={() => setActiveMealType('snack')}
              >
                <span className="grid place-items-center gap-1 text-sm font-bold">
                  <Plus size={26} />
                  加餐
                  {summary.mealTotals.snack > 0 ? ` ${summary.mealTotals.snack} kcal` : ''}
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>

      <WeightRecordSheet
        isOpen={isWeightSheetOpen}
        initialWeightKg={snapshot.currentWeightKg}
        isSubmitting={isCreatingRecord}
        onSubmit={createRecord}
        onClose={() => setWeightSheetOpen(false)}
      />
      <MealEntrySheet
        mealType={activeMealType}
        date={today}
        isSubmitting={isCreatingEntry}
        onSubmit={createEntry}
        onClose={() => setActiveMealType(null)}
      />
    </>
  );
};
