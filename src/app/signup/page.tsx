import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth/AuthForm';

export const metadata: Metadata = {
  title: 'Create Account | Tradehive Campus Market',
  description: 'Join Tradehive as a student buyer or campus seller for room deliveries, thrift stalls, and verified student trades.',
};

export default function SignupPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-12">
        <div className="w-10 h-10 border-4 border-[#E63B2E] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <AuthForm initialMode="signup" />
    </Suspense>
  );
}
