import { X } from 'lucide-react';
import { type PropsWithChildren } from 'react';
import { IconButton } from '@/components/ui/IconButton';

type SheetProps = PropsWithChildren<{
  title: string;
  isOpen: boolean;
  onClose: () => void;
}>;

export const Sheet = ({ title, isOpen, onClose, children }: SheetProps): JSX.Element | null => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 grid items-end bg-ink/40 px-3 pb-3" role="dialog" aria-modal>
      <div className="max-h-[88vh] overflow-y-auto rounded-t-2xl bg-mist p-5 shadow-soft">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-ink">{title}</h2>
          <IconButton label="关闭" icon={<X size={20} />} onClick={onClose} />
        </div>
        {children}
      </div>
    </div>
  );
};
