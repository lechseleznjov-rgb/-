'use client';

import {
  ArrowUpDown,
  Handshake,
  Leaf,
  PackageSearch,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { boardOptions } from '@/lib/mock-data';
import { cn, formatCurrency } from '@/lib/utils';
import { useOrderBookStore } from '@/stores';
import { ListingBoard } from '@/types';
import { OrderCard } from './OrderCard';
import { OrderFilters } from './OrderFilters';

const boardMeta: Record<
  ListingBoard,
  {
    icon: typeof Leaf;
    eyebrow: string;
    accentClass: string;
    accentPill: string;
    description: string;
  }
> = {
  [ListingBoard.COMPANY_OFFERS]: {
    icon: Leaf,
    eyebrow: 'Наши предложения',
    accentClass: 'from-offer-text to-offer-accent',
    accentPill: 'bg-offer-bg text-offer-text',
    description: 'Публикуем собственные товарные позиции AGRO VELES с прозрачными параметрами сделки.',
  },
  [ListingBoard.COMPANY_DEMAND]: {
    icon: Truck,
    eyebrow: 'Наш спрос',
    accentClass: 'from-demand-text to-demand-accent',
    accentPill: 'bg-demand-bg text-demand-text',
    description: 'Собираем закупку и CPT на ворота под проекты компании и клиентов.',
  },
  [ListingBoard.PARTNER_REQUESTS]: {
    icon: Handshake,
    eyebrow: 'Партнерские запросы',
    accentClass: 'from-partner-text to-partner-accent',
    accentPill: 'bg-partner-bg text-partner-text',
    description: 'Показываем региональные запросы партнёров и агентских сделок в едином потоке.',
  },
};

export function OrderBook() {
  const {
    activeBoard,
    filters,
    search,
    sort,
    setActiveBoard,
    getVisibleOrders,
    getBoardCount,
  } = useOrderBookStore();

  const filteredOrders = getVisibleOrders(activeBoard);
  const totalVolume = filteredOrders.reduce((sum, order) => sum + order.volume, 0);
  const averagePrice =
    filteredOrders.length > 0
      ? filteredOrders.reduce((sum, order) => sum + order.price, 0) / filteredOrders.length
      : 0;
  const activeFilterCount =
    Object.values(filters).filter((value) => value !== undefined && value !== '').length +
    (search.trim() ? 1 : 0);
  const currentBoard = boardMeta[activeBoard];
  const BoardIcon = currentBoard.icon;

  return (
    <Card className="panel panel-premium overflow-hidden">
      <div className="border-b border-line bg-surface-soft px-5 py-5 sm:px-6 xl:px-7">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 2xl:flex-row 2xl:items-end 2xl:justify-between">
            <div className="space-y-2">
              <div className={cn('chip', currentBoard.accentPill)}>
                <BoardIcon className="h-4 w-4" />
                {currentBoard.eyebrow}
              </div>
              <div>
                <h2 className="section-title">Стакан AgroVeles</h2>
                <div className="accent-line mt-3 max-w-[220px]" />
                <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
                  {currentBoard.description} Карточки подготовлены для быстрого чтения: цена, объём,
                  регион, базис и условия постоплаты всегда на виду.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="metric-card">
                <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">Позиции</p>
                <p className="mt-2 text-2xl font-semibold text-foreground">{filteredOrders.length}</p>
              </div>
              <div className="metric-card">
                <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">Общий объём</p>
                <p className="mt-2 text-2xl font-semibold text-foreground">
                  {totalVolume.toLocaleString('ru-RU')} т
                </p>
              </div>
              <div className="metric-card">
                <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">Средняя цена</p>
                <p className="mt-2 text-2xl font-semibold text-foreground">
                  {filteredOrders.length ? formatCurrency(averagePrice) : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 xl:grid-cols-3">
            {boardOptions.map((board) => {
              const config = boardMeta[board.value];
              const Icon = config.icon;
              const isActive = activeBoard === board.value;

              return (
                <button
                  key={board.value}
                  type="button"
                  onClick={() => setActiveBoard(board.value)}
                  className={cn(
                    'rounded-[1.6rem] border px-4 py-4 text-left transition-all',
                    isActive
                      ? 'border-[rgba(34,197,94,0.15)] bg-[linear-gradient(160deg,rgba(26,42,34,0.96),rgba(18,31,23,0.98))] text-ink-inverse shadow-glow'
                      : 'border-line bg-surface text-foreground hover:border-line-strong hover:bg-surface'
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={cn(
                        'flex h-12 w-12 items-center justify-center rounded-2xl text-ink-inverse',
                        isActive ? `bg-gradient-to-br ${config.accentClass}` : 'bg-night'
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 text-sm font-semibold',
                        isActive ? 'bg-white/10 text-white' : config.accentPill
                      )}
                    >
                      {getBoardCount(board.value)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{board.label}</h3>
                  <p className={cn('mt-2 text-sm leading-6', isActive ? 'text-white/72' : 'text-muted-foreground')}>
                    {board.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-b border-line px-5 py-5 sm:px-6 xl:px-7">
        <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <div className="chip-soft">
            <PackageSearch className="h-4 w-4" />
            {boardMeta[activeBoard].eyebrow}
          </div>
          <div className="chip">
            <ShieldCheck className="h-4 w-4" />
            {activeFilterCount ? `Активных фильтров: ${activeFilterCount}` : 'Показываем полный пул'}
          </div>
          <div className="chip">
            <ArrowUpDown className="h-4 w-4" />
            Сортировка: {sort.field === 'updatedAt' ? 'свежесть' : sort.field === 'price' ? 'цена' : sort.field === 'volume' ? 'объём' : 'постоплата'}
          </div>
        </div>

        <OrderFilters />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[1.4rem] border border-line bg-surface px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Найдено {filteredOrders.length} {filteredOrders.length === 1 ? 'позиция' : filteredOrders.length < 5 ? 'позиции' : 'позиций'}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Карточки отсортированы так, чтобы цену, объем, базис и приемку можно было считать с первого взгляда.
            </p>
          </div>
          <span className="chip-soft">Вторичные параметры убраны в расширенные фильтры</span>
        </div>
      </div>

      <ScrollArea className="h-[min(980px,calc(100vh-12.5rem))] min-h-[560px] px-5 py-5 sm:px-6 xl:px-7">
        <div className="grid gap-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => <OrderCard key={order.id} order={order} />)
          ) : (
            <div className="rounded-[1.75rem] border border-dashed border-line-strong bg-surface-soft px-6 py-14 text-center">
              <p className="text-lg font-semibold text-foreground">По текущим условиям позиций нет</p>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                Измените фильтры, снимите ограничение по приёмке или переключитесь на соседний блок
                стакана.
              </p>
            </div>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}
