'use client';

import { Filter, Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cropOptions, regionOptions, statusOptions } from '@/lib/mock-data';
import { useOrderBookStore } from '@/stores';
import { CropType, OrderStatus } from '@/types';

export function OrderFilters() {
  const { filters, search, sort, setFilter, setSearch, setSort, clearFilters } = useOrderBookStore();

  const hasAdvancedFilters =
    filters.minPrice !== undefined ||
    filters.maxPrice !== undefined ||
    filters.minVolume !== undefined ||
    filters.maxVolume !== undefined ||
    Boolean(filters.acceptanceOnly) ||
    sort.field !== 'updatedAt' ||
    sort.direction !== 'desc';

  return (
    <div className="space-y-4">
      <div className="grid gap-3 xl:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-ink-soft">
            <Search className="icon-form" />
            Поиск
          </span>
          <Input
            placeholder="Культура, регион, компания, менеджер"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="bg-surface"
          />
        </label>

        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-ink-soft">
            <Filter className="icon-form" />
            Культура
          </span>
          <select
            value={filters.crop ?? ''}
            onChange={(event) =>
              setFilter({
                crop: (event.target.value as CropType) || undefined,
              })
            }
            className="field-control"
          >
            <option value="">Все культуры</option>
            {cropOptions.map((crop) => (
              <option key={crop.value} value={crop.value}>
                {crop.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-ink-soft">Регион</span>
          <select
            value={filters.region ?? ''}
            onChange={(event) =>
              setFilter({
                region: event.target.value || undefined,
              })
            }
            className="field-control"
          >
            <option value="">Все регионы</option>
            {regionOptions.map((region) => (
              <option key={region.value} value={region.value}>
                {region.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-ink-soft">Статус</span>
          <select
            value={filters.status ?? ''}
            onChange={(event) =>
              setFilter({
                status: (event.target.value as OrderStatus) || undefined,
              })
            }
            className="field-control"
          >
            <option value="">Все статусы</option>
            {statusOptions.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <details className="group w-full rounded-[1.5rem] border border-line bg-surface-soft px-4 py-4 lg:w-auto lg:min-w-[720px]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-foreground">
            <span className="inline-flex items-center gap-2">
              <SlidersHorizontal className="icon-form" />
              Расширенные фильтры
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              {hasAdvancedFilters ? 'Есть активные параметры' : 'Цена, объем, приемка, сортировка'}
            </span>
          </summary>

          <div className="mt-4 grid gap-3 2xl:grid-cols-[repeat(4,minmax(0,1fr))_1.25fr_240px]">
            <label className="space-y-2">
              <span className="text-sm font-medium text-ink-soft">Цена от</span>
              <Input
                type="number"
                placeholder="0"
                value={filters.minPrice ?? ''}
                onChange={(event) =>
                  setFilter({
                    minPrice: event.target.value ? Number(event.target.value) : undefined,
                  })
                }
                className="bg-surface"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-ink-soft">Цена до</span>
              <Input
                type="number"
                placeholder="0"
                value={filters.maxPrice ?? ''}
                onChange={(event) =>
                  setFilter({
                    maxPrice: event.target.value ? Number(event.target.value) : undefined,
                  })
                }
                className="bg-surface"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-ink-soft">Объем от</span>
              <Input
                type="number"
                placeholder="0"
                value={filters.minVolume ?? ''}
                onChange={(event) =>
                  setFilter({
                    minVolume: event.target.value ? Number(event.target.value) : undefined,
                  })
                }
                className="bg-surface"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-ink-soft">Объем до</span>
              <Input
                type="number"
                placeholder="0"
                value={filters.maxVolume ?? ''}
                onChange={(event) =>
                  setFilter({
                    maxVolume: event.target.value ? Number(event.target.value) : undefined,
                  })
                }
                className="bg-surface"
              />
            </label>

            <div className="space-y-2">
              <span className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                <Filter className="icon-form" />
                Дополнительно
              </span>
              <div className="flex min-h-12 items-center rounded-2xl border border-line bg-surface px-4 py-3">
                <label className="flex items-start gap-2 text-sm font-medium text-foreground">
                  <input
                    type="checkbox"
                    checked={Boolean(filters.acceptanceOnly)}
                    onChange={(event) => setFilter({ acceptanceOnly: event.target.checked || undefined })}
                    className="mt-0.5 h-4 w-4 rounded border-input text-primary focus:ring-primary"
                  />
                  <span>Только приемка с постоплатой</span>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-sm font-medium text-ink-soft">Сортировка</span>
              <select
                value={`${sort.field}:${sort.direction}`}
                onChange={(event) => {
                  const [field, direction] = event.target.value.split(':');
                  setSort({
                    field: field as 'updatedAt' | 'price' | 'volume' | 'paymentDays',
                    direction: direction as 'asc' | 'desc',
                  });
                }}
                className="field-control"
              >
                <option value="updatedAt:desc">Сначала свежие</option>
                <option value="price:desc">Цена по убыванию</option>
                <option value="price:asc">Цена по возрастанию</option>
                <option value="volume:desc">Большой объем сверху</option>
                <option value="paymentDays:asc">Меньше постоплата</option>
              </select>
            </div>
          </div>
        </details>

        <Button variant="outline" onClick={clearFilters} className="h-12 rounded-2xl px-5">
          Сбросить
        </Button>
      </div>
    </div>
  );
}
