'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCrmStore } from '@/stores';
import { CrmWorkspace } from './CrmWorkspace';

const SESSION_KEY = 'agroveles-manager-session';
const DEFAULT_MANAGER_EMAIL = process.env.NEXT_PUBLIC_MANAGER_EMAIL ?? 'manager@agroveles.ru';
const DEFAULT_MANAGER_PASSWORD = process.env.NEXT_PUBLIC_MANAGER_PASSWORD ?? 'agroveles2026';
const fieldClassName = 'field-control';

export function ManagerDashboard() {
  const users = useCrmStore((state) => state.users);
  const setCurrentUser = useCrmStore((state) => state.setCurrentUser);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({
    email: DEFAULT_MANAGER_EMAIL,
    password: DEFAULT_MANAGER_PASSWORD,
  });
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    setIsAuthenticated(window.localStorage.getItem(SESSION_KEY) === 'true');
  }, []);

  const defaultUserId = useMemo(() => users[0]?.id ?? '', [users]);

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      credentials.email.trim() === DEFAULT_MANAGER_EMAIL &&
      credentials.password.trim() === DEFAULT_MANAGER_PASSWORD
    ) {
      window.localStorage.setItem(SESSION_KEY, 'true');
      setCurrentUser(defaultUserId);
      setIsAuthenticated(true);
      setLoginError('');
      return;
    }

    setLoginError('Неверные данные доступа.');
  };

  const handleLogout = () => {
    window.localStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="mx-auto grid min-h-[74vh] max-w-[760px] place-items-center px-4 py-12">
        <Card className="panel w-full p-6 sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-foreground text-ink-inverse">
            <ShieldCheck className="icon-card" />
          </div>
          <h1 className="section-title mt-5 text-3xl">Кабинет менеджера</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            CRM-модуль AGRO VELES для клиентов, партнеров, сделок, задач и публикаций в стакане.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-ink-soft">Email</span>
              <input
                type="email"
                value={credentials.email}
                onChange={(event) => setCredentials((state) => ({ ...state, email: event.target.value }))}
                className={fieldClassName}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-ink-soft">Пароль</span>
              <input
                type="password"
                value={credentials.password}
                onChange={(event) => setCredentials((state) => ({ ...state, password: event.target.value }))}
                className={fieldClassName}
              />
            </label>

            {loginError ? <p className="text-sm font-medium text-destructive">{loginError}</p> : null}

            <div className="rounded-[1.25rem] border border-dashed border-line-strong bg-surface-soft px-4 py-3 text-sm leading-6 text-muted-foreground">
              Demo-доступ для локальной проверки: <strong>{DEFAULT_MANAGER_EMAIL}</strong> /{' '}
              <strong>{DEFAULT_MANAGER_PASSWORD}</strong>.
            </div>

            <Button className="h-12 w-full rounded-2xl text-sm font-semibold">Войти в кабинет</Button>

            <Link href="/" className="block text-center text-sm font-medium text-olive-strong hover:underline">
              Вернуться на сайт
            </Link>
          </form>
        </Card>
      </div>
    );
  }

  return <CrmWorkspace onLogout={handleLogout} />;
}
