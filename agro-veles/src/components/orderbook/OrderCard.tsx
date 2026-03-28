'use client';

import {
  CalendarClock,
  Clock3,
  Handshake,
  MapPinned,
  MoveRight,
  ShieldCheck,
  Truck,
  UserRound,
  Warehouse,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';
import { useCalculatorStore } from '@/stores';
import { Order } from '@/types';
import { ListingBoard, ListingSource, OrderStatus, OrderType } from '@/types/enums';

interface OrderCardProps {
  order: Order;
}

const statusLabels: Record<OrderStatus, string> = {
  active: 'Активно',
  pending: 'На согласовании',
  closed: 'Закрыто',
  cancelled: 'Снято',
};

const boardLabels: Record<ListingBoard, string> = {
  'company-offers': 'Наш оффер',
  'company-demand': 'Наш спрос',
  'partner-requests': 'Партнерский запрос',
};

const boardTone: Record<ListingBoard, string> = {
  'company-offers': 'status-success',
  'company-demand': 'status-warning',
  'partner-requests': 'status-info',
};

const statusTone: Record<OrderStatus, string> = {
  active: 'status-success',
  pending: 'status-warning',
  closed: 'status-info',
  cancelled: 'status-danger',
};

const priorityTone = {
  high: 'bg-destructive',
  medium: 'bg-warning',
  low: 'bg-ink-muted',
};

export function OrderCard({ order }: OrderCardProps) {
  const { fillFromOrder } = useCalculatorStore();

  const boardIcon =
    order.board === ListingBoard.COMPANY_DEMAND ? (
      <Truck className="icon-inline" />
    ) : order.board === ListingBoard.PARTNER_REQUESTS ? (
      <Handshake className="icon-inline" />
    ) : (
      <ShieldCheck className="icon-inline" />
    );

  return (
    <article className="surface-raised p-5 transition-transform hover:-translate-y-0.5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={cn('gap-1 rounded-full px-3 py-1.5 text-sm', boardTone[order.board])}>
              {boardIcon}
              {boardLabels[order.board]}
            </Badge>
            <Badge variant="outline" className={cn('rounded-full px-3 py-1.5 text-sm', statusTone[order.status])}>
              {statusLabels[order.status]}
            </Badge>
            <Badge variant="secondary" className="rounded-full px-3 py-1.5 text-sm">
              {order.type === OrderType.OFFER ? 'Продажа' : 'Покупка'}
            </Badge>
            <span className={cn('h-2.5 w-2.5 rounded-full', priorityTone[order.priority])} />
          </div>

          <div className="space-y-2">
            <h3 className="display-subtle text-2xl text-foreground">{order.cropName}</h3>
            <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
              <span className="chip-soft">
                <Warehouse className="icon-inline" />
                {order.company}
              </span>
              <span className="chip-soft">{order.quality}</span>
              <span className="chip-soft">
                {order.source === ListingSource.COMPANY ? 'Собственная публикация' : 'Партнер проекта'}
              </span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="surface-quiet px-4 py-3">
              <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink-muted">
                <MapPinned className="icon-status" />
                Регион
              </p>
              <p className="text-sm font-semibold text-foreground">{order.region}</p>
              <p className="mt-1 text-sm text-muted-foreground">{order.city}</p>
            </div>

            <div className="surface-quiet px-4 py-3">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-ink-muted">Объем</p>
              <p className="text-sm font-semibold text-foreground">{formatNumber(order.volume)} т</p>
              <p className="mt-1 text-sm text-muted-foreground">{order.priceWithVAT ? 'С НДС' : 'Без НДС'}</p>
            </div>

            <div className="surface-quiet px-4 py-3">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-ink-muted">Базис</p>
              <p className="text-sm font-semibold text-foreground">{order.basis}</p>
              <p className="mt-1 text-sm text-muted-foreground">{order.deliveryWindow}</p>
            </div>

            <div className="surface-quiet px-4 py-3">
              <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink-muted">
                <CalendarClock className="icon-status" />
                Условия
              </p>
              <p className="text-sm font-semibold text-foreground">{order.paymentTerms}</p>
              <p className="mt-1 text-sm text-muted-foreground">{order.logistics}</p>
            </div>
          </div>
        </div>

        <div className="surface-quiet min-w-full px-5 py-4 xl:min-w-[288px]">
          <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">Цена</p>
          <p className="mt-2 text-3xl font-semibold text-foreground">{formatCurrency(order.price)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="chip-soft">
              <UserRound className="icon-inline" />
              {order.author}
            </span>
            <span className="chip-soft">Обновлено {new Date(order.updatedAt).toLocaleDateString('ru-RU')}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="space-y-2">
          {order.isAcceptance ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-acceptance-border bg-acceptance-bg px-3 py-1.5 text-sm font-semibold text-acceptance-text">
              <Clock3 className="icon-inline" />
              Приемка с постоплатой {order.paymentDays} дн.
            </div>
          ) : null}
          {order.comments ? <p className="max-w-3xl text-sm leading-6 text-ink-soft">{order.comments}</p> : null}
        </div>

        <Button onClick={() => fillFromOrder(order)} className="h-11 rounded-full px-5">
          В калькулятор
          <MoveRight className="icon-action ml-2" />
        </Button>
      </div>
    </article>
  );
}
