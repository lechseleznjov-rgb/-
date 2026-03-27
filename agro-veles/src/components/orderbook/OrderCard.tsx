'use client';

import { Order } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calculator } from 'lucide-react';
import { useCalculatorStore } from '@/stores';

interface OrderCardProps {
  order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
  const { fillFromOrder } = useCalculatorStore();

  const statusColors = {
    active: 'bg-brand-400/15 text-brand-400 border-brand-400/40',
    pending: 'bg-[#D29922]/15 text-[#D29922] border-[#D29922]/40',
    closed: 'bg-[#8B949E]/15 text-[#8B949E] border-[#8B949E]/40',
    cancelled: 'bg-destructive/15 text-destructive border-destructive/40',
  };

  const priorityColors = {
    high: 'bg-destructive',
    medium: 'bg-[#D29922]',
    low: 'bg-brand-400',
  };

  const cropCategoryColors: Record<string, string> = {
    'Пшеница': 'bg-[#E3B341]/15 text-[#E3B341]',
    'Подсолнечник': 'bg-[#D29922]/15 text-[#D29922]',
    'Кукуруза': 'bg-[#E3B341]/15 text-[#E3B341]',
    'Ячмень': 'bg-[#E3B341]/15 text-[#E3B341]',
    'Соя': 'bg-[#7EE787]/15 text-[#7EE787]',
    'Рапс': 'bg-[#D29922]/15 text-[#D29922]',
  };

  const handleCalculate = () => {
    fillFromOrder({
      price: order.price,
      priceWithVAT: order.priceWithVAT,
      volume: order.volume,
    });
  };

  return (
    <div className="p-4 bg-card border border-[#30363D] rounded-lg hover:border-brand-400/50 transition-colors group">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <div className={`w-2 h-2 rounded-full ${priorityColors[order.priority]}`} />
          <h4 className="font-semibold text-[#F0F6FC]">{order.cropName}</h4>
          <Badge variant="outline" className={statusColors[order.status]}>
            {order.quality}
          </Badge>
        </div>
        <Button
          size="sm"
          onClick={handleCalculate}
          className="bg-brand-500 hover:bg-brand-600 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Calculator className="w-4 h-4 mr-1" />
          Рассчитать
        </Button>
      </div>

      <div className="flex items-baseline gap-2 mb-2 flex-wrap">
        <span className="text-sm text-[#8B949E]">
          {order.type === 'offer' ? 'ПРОДАЁМ' : 'ПОКУПАЕМ'}
        </span>
        <span className="text-xl font-bold font-mono text-[#F0F6FC]">
          {order.price.toLocaleString('ru-RU')}
        </span>
        <span className="text-sm text-[#8B949E]">₽/т</span>
        <Badge variant="outline" className="text-xs">
          {order.priceWithVAT ? 'с НДС' : 'без НДС'}
        </Badge>
      </div>

      <div className="flex items-center gap-2 text-sm text-[#8B949E] flex-wrap">
        <span>{order.region}</span>
        <span>•</span>
        <span>{order.volume.toLocaleString('ru-RU')} т</span>
        <span>•</span>
        <span>{order.city}</span>
        <span>•</span>
        <span>{order.basis}</span>
      </div>

      <div className="flex items-center gap-2 mt-3 flex-wrap">
        <Badge 
          variant="secondary" 
          className={cropCategoryColors[order.cropName.split(' ')[0]] || 'bg-[#8B949E]/15 text-[#8B949E]'}
        >
          {order.cropName.split(' ')[0]}
        </Badge>
        <Badge variant="outline" className={statusColors[order.status]}>
          {order.status === 'active' ? 'Активно' : 
           order.status === 'pending' ? 'На рассмотрении' :
           order.status === 'closed' ? 'Закрыто' : 'Отменено'}
        </Badge>
        <span className="text-xs text-[#6E7681] ml-auto">
          {new Date(order.createdAt).toLocaleDateString('ru-RU')}
        </span>
      </div>
    </div>
  );
}
