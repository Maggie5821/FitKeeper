import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Sheet } from '@/components/ui/Sheet';
import { MEAL_DEFINITIONS } from '@/constants/meals';
import type { MealType } from '@/types/domain';

type MealEntrySheetProps = {
  mealType: MealType | null;
  date: string;
  isSubmitting: boolean;
  onSubmit: (input: {
    mealType: MealType;
    foodName: string;
    calories: number;
    date: string;
    note?: string;
  }) => Promise<unknown>;
  onClose: () => void;
};

export const MealEntrySheet = ({
  mealType,
  date,
  isSubmitting,
  onSubmit,
  onClose,
}: MealEntrySheetProps): JSX.Element | null => {
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [note, setNote] = useState('');
  const mealLabel = MEAL_DEFINITIONS.find((meal) => meal.type === mealType)?.label ?? '餐食';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<unknown> => {
    event.preventDefault();
    if (!mealType) {
      return;
    }

    await onSubmit({
      mealType,
      foodName,
      calories: Number(calories),
      date,
      note: note.trim() || undefined,
    });
    setFoodName('');
    setCalories('');
    setNote('');
    onClose();
  };

  return (
    <Sheet title={`录入${mealLabel}`} isOpen={mealType !== null} onClose={onClose}>
      <form className="grid gap-4" onSubmit={(event) => void handleSubmit(event)}>
        <Field
          label="食物名称"
          value={foodName}
          onChange={(event) => setFoodName(event.target.value)}
          placeholder="例如：鸡胸肉沙拉"
          required
        />
        <Field
          label="热量"
          type="number"
          min="0"
          value={calories}
          onChange={(event) => setCalories(event.target.value)}
          suffix="kcal"
          required
        />
        <Field
          label="备注"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="可选"
        />
        <Button type="submit" disabled={isSubmitting}>
          保存
        </Button>
      </form>
    </Sheet>
  );
};
