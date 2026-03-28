'use client';

import { Briefcase, Calculator } from 'lucide-react';
import { UserMode } from '@/types';
import { useCalculatorStore } from '@/stores';
import { cn } from '@/lib/utils';

const modeMeta = {
  [UserMode.TRADER]: {
    icon: Calculator,
    title: 'Трейдер',
    description: 'Считаем полную сделку: закупка, продажа, логистика и деньги.',
  },
  [UserMode.AGENT]: {
    icon: Briefcase,
    title: 'Агент',
    description: 'Только комиссия, объём и конечный заработок.',
  },
};

export function ModeSelector() {
  const { mode, setInput } = useCalculatorStore();

  return (
    <div className="grid gap-2 md:grid-cols-2">
      {(Object.keys(modeMeta) as UserMode[]).map((item) => {
        const entry = modeMeta[item];
        const Icon = entry.icon;
        const isActive = mode === item;

        return (
          <button
            key={item}
            type="button"
            onClick={() => setInput('mode', item)}
            className={cn(
              'rounded-[1.35rem] border px-4 py-4 text-left transition-all',
              isActive
                ? 'border-transparent bg-foreground text-ink-inverse shadow-soft'
                : 'border-line bg-surface text-foreground hover:border-line-strong hover:bg-surface-soft'
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded-2xl',
                  isActive ? 'bg-white/10 text-ink-inverse' : 'bg-olive-soft text-olive-strong'
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-semibold">{entry.title}</p>
                <p className={cn('mt-1 text-sm leading-5', isActive ? 'text-white/74' : 'text-muted-foreground')}>
                  {entry.description}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
