import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { clsx } from 'clsx';

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon: ReactNode;
};

export const IconButton = ({
  label,
  icon,
  className,
  ...props
}: IconButtonProps): JSX.Element => (
  <button
    aria-label={label}
    title={label}
    className={clsx(
      'grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-soft ring-1 ring-ink/10 transition active:scale-95',
      className,
    )}
    {...props}
  >
    {icon}
  </button>
);
