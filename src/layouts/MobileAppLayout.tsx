import { type PropsWithChildren } from 'react';
import { APP_EN_NAME, APP_NAME } from '@/constants/app';

export const MobileAppLayout = ({ children }: PropsWithChildren): JSX.Element => (
  <main className="min-h-dvh bg-mist text-ink">
    <div className="mx-auto min-h-dvh w-full max-w-md bg-[linear-gradient(180deg,#eef7f1_0%,#fff8e7_52%,#f8eeee_100%)] shadow-soft">
      <header className="fixed left-1/2 top-0 z-30 flex h-16 w-full max-w-md -translate-x-1/2 items-center justify-between px-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink/50">{APP_EN_NAME}</p>
          <h1 className="text-base font-black">{APP_NAME}</h1>
        </div>
      </header>
      {children}
    </div>
  </main>
);
