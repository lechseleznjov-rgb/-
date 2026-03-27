'use client';

import { UserMode } from '@/types';
import { useCalculatorStore } from '@/stores';
import { Button } from '@/components/ui/button';

export function ModeSelector() {
  const { mode, setInput } = useCalculatorStore();

  return (
    <div className="flex gap-1 p-1 bg-[#161B22] rounded-lg">
      <Button
        variant={mode === UserMode.TRADER ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setInput('mode', UserMode.TRADER)}
        className={mode === UserMode.TRADER ? 'bg-brand-500 hover:bg-brand-600 flex-1' : 'flex-1'}
      >
        Трейдер
      </Button>
      <Button
        variant={mode === UserMode.AGENT ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setInput('mode', UserMode.AGENT)}
        className={mode === UserMode.AGENT ? 'bg-brand-500 hover:bg-brand-600 flex-1' : 'flex-1'}
      >
        Агент
      </Button>
    </div>
  );
}
