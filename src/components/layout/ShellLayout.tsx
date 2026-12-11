'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import BottomNav from '@/components/BottomNav';
import { BasketNotification } from '@/components/ui/BasketNotification';
import { useAuthStore } from '@/store/useAuthStore';

interface ShellLayoutProps {
  children: React.ReactNode;
}

export const ShellLayout: React.FC<ShellLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const hydrateAuth = useAuthStore((state) => state.hydrate);

  React.useEffect(() => {
    hydrateAuth();
  }, [hydrateAuth]);

  // Pages that should NOT have header, footer, or bottom navigation
  const isAuthPage = pathname === '/login' || pathname === '/signup' || pathname?.startsWith('/login/') || pathname?.startsWith('/signup/');

  if (isAuthPage) {
    return (
      <main className="w-full min-h-screen flex flex-col">
        {children}
      </main>
    );
  }

  // Footer is strictly displayed on the main homepage alone, removed from all other pages
  const isHomePage = pathname === '/';

  return (
    <>
      <Navbar />
      <main className="flex-grow w-full">
        {children}
      </main>
      <BasketNotification />
      {isHomePage && <Footer />}
      <BottomNav />
    </>
  );
};
