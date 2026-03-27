'use client';

import { useOrderBookStore } from '@/stores';
import { Input } from '@/components/ui/input';
import { Search, Filter, X } from 'lucide-react';
import { CropType, OrderStatus } from '@/types';
import { cropOptions } from '@/lib/mock-data';

export function OrderFilters() {
  const { filters, search, setFilter, setSearch, clearFilters } = useOrderBookStore();

  const hasActiveFilters = Object.keys(filters).length > 0 || search;

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B949E]" />
        <Input
          placeholder="Поиск по культуре, региону, компании..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-[#0D1117] border-[#30363D] text-[#F0F6FC]"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <X className="w-4 h-4 text-[#8B949E] hover:text-[#F0F6FC]" />
          </button>
        )}
      </div>

      {/* Filter buttons */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1 text-[#8B949E] text-sm">
          <Filter className="w-4 h-4" />
          <span>Фильтры:</span>
        </div>

        {/* Crop filter */}
        <select
          value={filters.crop || ''}
          onChange={(e) => setFilter({ crop: e.target.value as CropType || undefined })}
          className="bg-[#21262D] border border-[#30363D] text-[#F0F6FC] text-sm rounded-md px-3 py-1.5 focus:outline-none focus:border-brand-400"
        >
          <option value="">Все культуры</option>
          {cropOptions.map((crop) => (
            <option key={crop.value} value={crop.value}>
              {crop.label}
            </option>
          ))}
        </select>

        {/* Status filter */}
        <select
          value={filters.status || ''}
          onChange={(e) => setFilter({ status: e.target.value as OrderStatus || undefined })}
          className="bg-[#21262D] border border-[#30363D] text-[#F0F6FC] text-sm rounded-md px-3 py-1.5 focus:outline-none focus:border-brand-400"
        >
          <option value="">Все статусы</option>
          <option value="active">Активные</option>
          <option value="pending">На рассмотрении</option>
          <option value="closed">Закрытые</option>
        </select>

        {/* Price range */}
        <div className="flex items-center gap-1">
          <Input
            type="number"
            placeholder="Цена от"
            value={filters.minPrice || ''}
            onChange={(e) => setFilter({ minPrice: Number(e.target.value) || undefined })}
            className="w-24 bg-[#21262D] border-[#30363D] text-[#F0F6FC] text-sm"
          />
          <span className="text-[#8B949E]">-</span>
          <Input
            type="number"
            placeholder="до"
            value={filters.maxPrice || ''}
            onChange={(e) => setFilter({ maxPrice: Number(e.target.value) || undefined })}
            className="w-24 bg-[#21262D] border-[#30363D] text-[#F0F6FC] text-sm"
          />
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-sm text-destructive hover:text-destructive/80 transition-colors"
          >
            <X className="w-4 h-4" />
            Сбросить
          </button>
        )}
      </div>
    </div>
  );
}
