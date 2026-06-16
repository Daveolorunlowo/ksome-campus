'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, Package } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export const Navbar = () => {
  const cartItems = useAppStore((state) => state.cart.length);

  return (
    <nav className="w-full bg-white border-b border-gray-100 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <span className="font-black text-xl tracking-tight text-[var(--color-brand-orange)]">KSOME Campus Delivery</span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex space-x-8 items-center text-gray-700 font-medium text-sm">
        <Link href="/" className="hover:text-[var(--color-brand-orange)] transition-colors">Start a Run</Link>
        <Link href="/history" className="hover:text-[var(--color-brand-orange)] transition-colors">Order History</Link>
        <Link href="/dashboard" className="hover:text-[var(--color-brand-orange)] transition-colors">Runner Dashboard</Link>
      </div>

      {/* Right Profile & Cart */}
      <div className="flex items-center space-x-6">
        <Link href="/checkout" className="relative p-2 text-gray-700 hover:text-[var(--color-brand-orange)] transition-colors">
          <ShoppingCart className="h-5 w-5" />
          {cartItems > 0 && (
            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white bg-[var(--color-brand-red)] rounded-full transform translate-x-1/4 -translate-y-1/4">
              {cartItems}
            </span>
          )}
        </Link>
        
        <Link href="/profile/client" className="hidden md:flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <span className="text-sm font-semibold text-[var(--color-brand-orange)]">Profile</span>
          <div className="w-8 h-8 rounded-full bg-[var(--color-brand-orange)] flex items-center justify-center text-white text-xs font-bold">
            KS
          </div>
        </Link>

        <button className="md:hidden p-2 text-gray-700">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </nav>
  );
};
