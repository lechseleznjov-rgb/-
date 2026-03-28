'use client';

import { Accessibility, MoonStar, SunMedium } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUIStore, ThemeMode } from '@/stores/ui.store';
import { cn } from '@/lib/utils';

const themeOptions: Array<{
  value: ThemeMode;
  label: string;
  shortLabel: string;
  icon: typeof SunMedium;
}> = [
  { value: 'light', label: 'Светлая тема', shortLabel: 'Светлая', icon: SunMedium },
  { value: 'dark', label: 'Темная тема', shortLabel: 'Темная', icon: MoonStar },
  { value: 'contrast', label: 'Режим для слабовидящих', shortLabel: 'Контраст', icon: Accessibility },
];

export function ThemeSwitcher() {
  const theme = useUIStore((state) => state.theme);
  const setTheme = useUIStore((state) => state.setTheme);

  return (
    <div className="flex items-center gap-1 rounded-full border border-[color:var(--header-border)] bg-[color:var(--header-surface)] p-1">
      {themeOptions.map((option) => {
        const Icon = option.icon;
        const isActive = option.value === theme;

        return (
          <Button
            key={option.value}
            type="button"
            variant="ghost"
            aria-label={option.label}
            aria-pressed={isActive}
            onClick={() => setTheme(option.value)}
            className={cn(
              'h-10 rounded-full px-3 text-sm font-semibold',
              isActive
                ? 'bg-[color:var(--header-text)] text-[color:var(--header-bg)] hover:bg-[color:var(--header-text)]'
                : 'text-[color:var(--header-text-soft)] hover:bg-[color:var(--header-surface)] hover:text-[color:var(--header-text)]'
            )}
          >
            <Icon className="icon-nav sm:mr-2" />
            <span className="hidden sm:inline">{option.shortLabel}</span>
          </Button>
        );
      })}
    </div>
  );
}
