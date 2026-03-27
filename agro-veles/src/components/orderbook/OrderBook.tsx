'use client';

import { useOrderBookStore } from '@/stores';
import { OrderCard } from './OrderCard';
import { OrderFilters } from './OrderFilters';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Package, ShoppingCart } from 'lucide-react';

export function OrderBook() {
  const { activeTab, setActiveTab, getFilteredOrders, offers, requests } = useOrderBookStore();

  const filteredOrders = getFilteredOrders();
  const totalVolume = filteredOrders.reduce((sum, order) => sum + order.volume, 0);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[#30363D]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-[#F0F6FC]">Стакан заявок</h2>
          <div className="text-sm text-[#8B949E]">
            <span className="font-mono text-[#F0F6FC]">{filteredOrders.length}</span> заявок, 
            {' '}<span className="font-mono text-[#F0F6FC]">{totalVolume.toLocaleString('ru-RU')}</span> т
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'offers' | 'requests')}>
          <TabsList className="grid w-full grid-cols-2 bg-[#161B22]">
            <TabsTrigger value="offers" className="data-[state=active]:bg-brand-500">
              <Package className="w-4 h-4 mr-2" />
              Предложения
              <span className="ml-2 text-xs bg-[#30363D] px-1.5 py-0.5 rounded-full">
                {offers.length}
              </span>
            </TabsTrigger>
            <TabsTrigger value="requests" className="data-[state=active]:bg-brand-500">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Запросы
              <span className="ml-2 text-xs bg-[#30363D] px-1.5 py-0.5 rounded-full">
                {requests.length}
              </span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Filters */}
      <div className="p-4 border-b border-[#30363D]">
        <OrderFilters />
      </div>

      {/* Orders list */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-3">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-[#8B949E]">Нет заявок по выбранным фильтрам</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
