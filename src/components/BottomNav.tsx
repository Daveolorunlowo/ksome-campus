'use client';

import React from 'react';
import { Home, Store, Package, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';

export default function BottomNav() {
  const pathname = usePathname();
  const { isAuthenticated, user } = useAuthStore();

  const profileHref = isAuthenticated
    ? (user?.role === 'SELLER' ? '/profile/worker' : '/profile/client')
    : '/login';

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Stalls', href: '/#stalls', icon: Store },
    { name: 'Orders', href: '/history', icon: Package },
    { name: 'Profile', href: profileHref, icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-gray-100 z-40 pb-safe shadow-sm">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 active:scale-95 transition-all ${
                isActive ? 'text-[#E63B2E]' : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              <div className={`p-1 rounded-full ${isActive ? 'bg-red-50' : ''}`}>
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
