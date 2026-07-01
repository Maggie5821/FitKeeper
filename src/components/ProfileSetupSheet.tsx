import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Sheet } from '@/components/ui/Sheet';
import { CALORIE_PLAN_LABELS } from '@/constants/app';
import type { CaloriePlanType } from '@/types/domain';

type ProfileSetupSheetProps = {
  isOpen: boolean;
  isSubmitting: boolean;
  onSubmit: (input: {
    heightCm: number;
    initialWeightKg: number;
    plan: CaloriePlanType;
  }) => Promise<unknown>;
  onClose: () => void;
};

const PLAN_OPTIONS = Object.entries(CALORIE_PLAN_LABELS) as [CaloriePlanType, string][];

export const ProfileSetupSheet = ({
  isOpen,
  isSubmitting,
  onSubmit,
  onClose,
}: ProfileSetupSheetProps): JSX.Element => {
  const [heightCm, setHeightCm] = useState('170');
  const [initialWeightKg, setInitialWeightKg] = useState('68.5');
  const [plan, setPlan] = useState<CaloriePlanType>('fat_loss');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    await onSubmit({
      heightCm: Number(heightCm),
      initialWeightKg: Number(initialWeightKg),
      plan,
    });
    onClose();
  };

  return (
    <Sheet title="新增用户数据" isOpen={isOpen} onClose={onClose}>
      <form className="grid gap-4" onSubmit={(event) => void handleSubmit(event)}>
        <Field
          label="身高"
          type="number"
          min="80"
          max="240"
          value={heightCm}
          onChange={(event) => setHeightCm(event.target.value)}
          suffix="cm"
          required
        />
        <Field
          label="当前体重"
          type="number"
          min="20"
          max="300"
          step="0.1"
          value={initialWeightKg}
          onChange={(event) => setInitialWeightKg(event.target.value)}
          suffix="kg"
          required
        />
        <fieldset className="grid gap-2">
          <legend className="text-sm font-semibold text-ink">热量管理方案</legend>
          <div className="grid grid-cols-3 gap-2">
            {PLAN_OPTIONS.map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`min-h-12 rounded-lg text-sm font-semibold ring-1 ring-ink/10 ${
                  plan === value ? 'bg-leaf text-white' : 'bg-white text-ink'
                }`}
                onClick={() => setPlan(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <Button type="submit" disabled={isSubmitting}>
          保存
        </Button>
      </form>
    </Sheet>
  );
};
