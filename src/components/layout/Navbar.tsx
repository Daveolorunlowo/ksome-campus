'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, User, Search, Store, LogIn, LogOut } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useAuthStore } from '@/store/useAuthStore';

export const Navbar = () => {
  const cartItems = useAppStore((state) => state.cart.length);
  const cartAnimationKey = useAppStore((state) => state.cartAnimationKey);
  const { user, isAuthenticated, logout } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isBouncing, setIsBouncing] = useState(false);
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!cartAnimationKey) return;
    setIsBouncing(true);
    const timer = setTimeout(() => setIsBouncing(false), 750);
    return () => clearTimeout(timer);
  }, [cartAnimationKey]);

  return (
    <header className="w-full sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5DFC9] shadow-[0_4px_16px_rgba(20,33,61,0.06)]">
      {/* Striped Market Awning Canopy */}
      <div className="market-awning" aria-hidden="true" />
      
      {/* Canopy Timber Mounting Rail */}
      <div className="w-full h-1 bg-[#14213D]/90 shadow-xs" aria-hidden="true" />

      <nav className="max-w-7xl mx-auto py-2.5 px-4 sm:px-6 md:px-12 flex items-center justify-between gap-3">
        {/* Left: Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/" className="flex items-center gap-2.5 group">
            {/* Hexagonal / Marketplace Brand Icon */}
            <div className="w-9 h-9 rounded-xl bg-[#E63B2E] text-[#FFC400] flex items-center justify-center font-black text-lg shadow-sm border border-red-700 group-hover:scale-105 transition-transform">
              T
            </div>
            <div className="leading-none">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-[#14213D] group-hover:text-[#E63B2E] transition-colors font-display">
                  Trade<span className="text-[#E63B2E]">hive</span>
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F8B4C] inline-block animate-pulse" title="Market Active"></span>
              </div>
              <span className="block text-[9.5px] font-bold text-stone-400 tracking-wider uppercase font-mono mt-0.5">
                Campus Market
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Market Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-sm mx-2 lg:mx-4">
          <div className="w-full relative flex items-center bg-[#FAF7F2] hover:bg-white focus-within:bg-white border border-[#E5DFC9] focus-within:border-[#14213D] rounded-full px-3 py-1.5 transition-all shadow-2xs group/search">
            <Search className="w-3.5 h-3.5 text-stone-400 mr-2 shrink-0 group-focus-within/search:text-[#E63B2E] transition-colors" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fans, vintage hoodies, kicks..." 
              className="w-full bg-transparent text-xs text-[#14213D] placeholder-stone-400 outline-none font-normal"
            />
            <span className="text-[9px] font-mono font-bold bg-[#14213D]/8 text-stone-600 px-1.5 py-0.5 rounded shrink-0">
              STALLS
            </span>
          </div>
        </div>

        {/* Right Navigation Links & Basket */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center space-x-1 text-[#14213D] font-bold text-xs tracking-tight">
            <Link 
              href="/#stalls" 
              className="px-3 py-1.5 rounded-lg hover:bg-stone-100 hover:text-[#E63B2E] transition-all flex items-center gap-1.5"
            >
              <Store className="w-3.5 h-3.5 text-stone-400" />
              <span>Stalls</span>
            </Link>
            <Link 
              href="/order" 
              className="px-3 py-1.5 rounded-lg hover:bg-stone-100 hover:text-[#E63B2E] transition-all flex items-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-stone-400" />
              <span>Custom Order</span>
            </Link>
            <Link 
              href="/dashboard" 
              className="px-3 py-1.5 rounded-lg hover:bg-stone-100 hover:text-[#E63B2E] transition-all flex items-center gap-1.5"
            >
              <span>Dashboard</span>
            </Link>
            <Link 
              href="/history" 
              className="px-3 py-1.5 rounded-lg hover:bg-stone-100 hover:text-[#E63B2E] transition-all"
            >
              My Orders
            </Link>
            <Link 
              href="/checkout" 
              className="px-3 py-1.5 rounded-lg hover:bg-stone-100 hover:text-[#E63B2E] transition-all"
            >
              Checkout
            </Link>
          </div>

          {/* Upgraded Market Basket Pill */}
          <Link 
            href="/checkout" 
            className={`relative px-3.5 py-1.5 bg-[#14213D] hover:bg-[#1E2E4E] text-white transition-all duration-200 flex items-center gap-2 font-mono text-xs font-bold rounded-full shadow-xs active:scale-95 group ${
              isBouncing ? 'animate-basket-bounce ring-4 ring-[#FFC400] ring-offset-2 scale-105' : ''
            }`} 
            title="Open Market Basket"
          >
            <ShoppingBag className={`h-3.5 w-3.5 text-[#FFC400] transition-transform ${isBouncing ? 'scale-125' : 'group-hover:scale-110'}`} />
            <span className="font-sans font-bold text-xs">Basket</span>
            {cartItems > 0 ? (
              <span className={`inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-black leading-none text-[#14213D] bg-[#FFC400] rounded-full shadow-2xs transition-transform ${
                isBouncing ? 'scale-125 animate-ping-once' : ''
              }`}>
                {cartItems}
              </span>
            ) : (
              <span className="text-[10px] text-stone-400 font-normal">0</span>
            )}
          </Link>

          {/* Student Profile / Sign In */}
          {mounted && isAuthenticated && user ? (
            <div className="flex items-center gap-1.5">
              <Link 
                href="/dashboard" 
                className="flex items-center gap-2 p-1 pl-2 bg-[#FAF7F2] hover:bg-stone-100 border border-[#E5DFC9] rounded-full transition-colors text-xs font-bold text-[#14213D]" 
                title={`${user.name} (${user.role}) - Open Custom Dashboard`}
              >
                <span className="hidden sm:inline max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
                <div className="w-7 h-7 rounded-full bg-[#E63B2E] text-white flex items-center justify-center text-[11px] font-black shadow-2xs">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </Link>
              <button
                type="button"
                onClick={logout}
                title="Sign Out"
                className="p-1.5 text-stone-400 hover:text-[#E63B2E] transition-colors rounded-full hover:bg-stone-100"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link 
              href="/login" 
              className="px-3.5 py-1.5 bg-[#FAF7F2] hover:bg-[#14213D] text-[#14213D] hover:text-white border border-[#E5DFC9] hover:border-[#14213D] transition-all duration-200 flex items-center gap-1.5 text-xs font-bold rounded-full shadow-2xs active:scale-95" 
              title="Sign in to your account"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};
