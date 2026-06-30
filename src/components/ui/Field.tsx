import { type InputHTMLAttributes, type ReactNode } from 'react';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  suffix?: ReactNode;
};

export const Field = ({ label, suffix, ...props }: FieldProps): JSX.Element => (
  <label className="grid gap-2 text-sm font-semibold text-ink">
    <span>{label}</span>
    <span className="flex min-h-12 items-center rounded-lg bg-white px-3 ring-1 ring-ink/10 focus-within:ring-2 focus-within:ring-leaf">
      <input
        className="min-w-0 flex-1 bg-transparent text-base font-medium outline-none placeholder:text-ink/30"
        {...props}
      />
      {suffix ? <span className="pl-2 text-sm text-ink/50">{suffix}</span> : null}
    </span>
  </label>
);
