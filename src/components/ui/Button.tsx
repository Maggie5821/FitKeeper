import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { clsx } from 'clsx';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  icon?: ReactNode;
};

const variantClassName: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-white shadow-soft active:scale-[0.98]',
  secondary: 'bg-white text-ink ring-1 ring-ink/10 shadow-soft active:scale-[0.98]',
  ghost: 'bg-transparent text-ink hover:bg-ink/5',
};

export const Button = ({
  variant = 'primary',
  icon,
  className,
  children,
  ...props
}: ButtonProps): JSX.Element => (
  <button
    className={clsx(
      'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50',
      variantClassName[variant],
      className,
    )}
    {...props}
  >
    {icon}
    {children}
  </button>
);
