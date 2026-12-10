'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { CheckCircle2, ShoppingBag, ArrowRight, X } from 'lucide-react';

export const BasketNotification: React.FC = () => {
  const { cart, lastAddedItem, cartAnimationKey, clearLastAddedItem } = useAppStore();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!lastAddedItem || !cartAnimationKey) return;

    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      clearLastAddedItem();
    }, 3800);

    return () => clearTimeout(timer);
  }, [cartAnimationKey, lastAddedItem, clearLastAddedItem]);

  if (!visible || !lastAddedItem) return null;

  const totalQuantity = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md animate-toast-spring pointer-events-auto">
      <div className="bg-[#FAF7F2] text-[#14213D] rounded-2xl shadow-2xl border-2 border-[#E5DFC9] p-3.5 sm:p-4 overflow-hidden relative">
        {/* Subtle top awning stripe accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E63B2E] via-[#FFC400] to-[#E63B2E]" />

        <div className="flex items-center gap-3">
          {/* Animated bouncy check icon */}
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 animate-basket-bounce" />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 pr-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#E63B2E]">Added to Basket!</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#14213D] text-[#FAF7F2]">
                <ShoppingBag className="w-3 h-3 text-[#FFC400]" />
                {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
              </span>
            </div>
            <p className="text-sm font-black truncate text-[#14213D] mt-0.5">
              {lastAddedItem.description || 'Market Item'}
            </p>
          </div>

          {/* Action Button */}
          <Link
            href="/checkout"
            onClick={() => setVisible(false)}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#E63B2E] text-white text-xs font-black hover:bg-[#d03226] active:scale-95 transition-all shadow-sm"
          >
            <span>Basket</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Dismiss */}
          <button
            onClick={() => {
              setVisible(false);
              clearLastAddedItem();
            }}
            className="shrink-0 p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/50 transition-colors"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Auto dismiss countdown progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-stone-200/50 overflow-hidden">
          <div className="h-full bg-[#FFC400] animate-shrink-progress origin-left" />
        </div>
      </div>
    </div>
  );
};
