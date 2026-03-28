'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Briefcase, LayoutGrid, Leaf, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ThemeSwitcher } from './ThemeSwitcher';

const navigation = [
  { label: 'Стакан', href: '/#market', icon: LayoutGrid },
  { label: 'Услуги', href: '/#services', icon: Briefcase },
  { label: 'Калькулятор', href: '/#calculator', icon: Leaf },
];

export function Header() {
  const pathname = usePathname();
  const isManagerPage = pathname === '/manager';

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--header-border)] bg-[color:var(--header-bg)] text-[color:var(--header-text)] backdrop-blur-xl">
      <div className="app-shell flex min-h-[5.4rem] items-center justify-between gap-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-full border border-[color:var(--header-border)] bg-[color:var(--header-surface)] px-3 py-2 transition hover:border-[color:var(--line-strong)]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,var(--gold-soft),var(--emerald-soft))] text-[color:var(--night)]">
              <Leaf className="icon-section" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[color:var(--header-text)]">
                Agro Veles
              </p>
              <p className="text-xs font-medium text-[color:var(--header-text-soft)]">
                B2B agro market
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-2 xl:flex">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[color:var(--header-text-soft)] transition hover:bg-[color:var(--header-surface)] hover:text-[color:var(--header-text)]"
                >
                  <Icon className="icon-nav" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-[color:var(--header-border)] bg-[color:var(--header-surface)] px-4 py-2.5 text-sm font-medium text-[color:var(--header-text-soft)] 2xl:flex">
            <ShieldCheck className="icon-inline text-[color:var(--gold)]" />
            Спокойный B2B-интерфейс для трейдинга и CRM
          </div>

          <ThemeSwitcher />

          <Button
            asChild
            variant={isManagerPage ? 'secondary' : 'default'}
            className="h-11 rounded-full px-4 text-sm font-semibold"
          >
            <Link href={isManagerPage ? '/' : '/manager'}>
              {isManagerPage ? 'На сайт' : 'Кабинет менеджера'}
              <ArrowRight className={cn('ml-2', isManagerPage ? 'icon-inline' : 'icon-action')} />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
