'use client';

import { Search, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function Navigation() {
  const { items, openCart } = useCartStore();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-border shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#E63B2E] text-white rounded-md flex items-center justify-center font-bold text-lg">
            T
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground font-display">Tradehive</span>
        </div>

        {/* Search Bar - hidden on mobile, shown on desktop */}
        <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search puff-puff, chargers, or printing services..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100/80 border-none focus:ring-2 focus:ring-brand-orange/50 outline-none transition-all text-sm"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            className="md:hidden p-2 text-foreground"
            aria-label="Search"
          >
            <Search size={22} />
          </button>
          
          <button 
            onClick={openCart}
            className="relative p-2 text-foreground transition-transform hover:scale-105 active:scale-95"
            aria-label="Cart"
          >
            <ShoppingBag size={24} />
            {itemCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-brand-orange rounded-full transform translate-x-1/4 -translate-y-1/4">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
