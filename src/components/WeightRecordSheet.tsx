import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Sheet } from '@/components/ui/Sheet';
import { getTodayDate } from '@/utils/date';

type WeightRecordSheetProps = {
  isOpen: boolean;
  initialWeightKg?: number;
  isSubmitting: boolean;
  onSubmit: (input: { weightKg: number; date: string; note?: string }) => Promise<unknown>;
  onClose: () => void;
};

export const WeightRecordSheet = ({
  isOpen,
  initialWeightKg = 68.5,
  isSubmitting,
  onSubmit,
  onClose,
}: WeightRecordSheetProps): JSX.Element => {
  const [weightKg, setWeightKg] = useState(String(initialWeightKg));
  const [date, setDate] = useState(getTodayDate());
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setWeightKg(String(initialWeightKg));
    setDate(getTodayDate());
    setNote('');
  }, [initialWeightKg, isOpen]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    await onSubmit({
      weightKg: Number(weightKg),
      date,
      note: note.trim() || undefined,
    });
    onClose();
  };

  return (
    <Sheet title="新增记录" isOpen={isOpen} onClose={onClose}>
      <form className="grid gap-4" onSubmit={(event) => void handleSubmit(event)}>
        <Field
          label="今日体重"
          type="number"
          min="20"
          max="300"
          step="0.1"
          value={weightKg}
          onChange={(event) => setWeightKg(event.target.value)}
          suffix="kg"
          required
        />
        <Field
          label="日期"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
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
