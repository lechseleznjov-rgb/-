'use client';

import { Leaf, Bell, User } from 'lucide-react';

export function Header() {
  return (
    <header className="h-14 bg-[#161B22] border-b border-[#30363D] flex items-center justify-between px-4 sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
          <Leaf className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-[#F0F6FC]">AGRO VELES</h1>
          <p className="text-xs text-[#8B949E]">Management</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#21262D] transition-colors relative">
          <Bell className="w-5 h-5 text-[#8B949E]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-brand-500 rounded-full" />
        </button>
        <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#21262D] transition-colors">
          <User className="w-5 h-5 text-[#8B949E]" />
        </button>
      </div>
    </header>
  );
}
