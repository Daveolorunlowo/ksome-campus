import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth/AuthForm';

export const metadata: Metadata = {
  title: 'Sign In | Tradehive Campus Market',
  description: 'Log into your Tradehive account to shop hostel stalls, order cafeteria meals, or manage your student seller stall.',
};

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-12">
        <div className="w-10 h-10 border-4 border-[#E63B2E] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <AuthForm initialMode="login" />
    </Suspense>
  );
}
