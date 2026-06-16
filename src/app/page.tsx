'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Utensils, ShoppingCart, FileText, Package, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">

          <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tight">
            Lightning-Fast<br/>
            <span className="text-[var(--color-brand-orange)]">Campus Delivery</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-lg">
            From cafeterias to buttery shops, get what you need without leaving your room. The ultimate logistical wingman for Bowen University students.
          </p>
          <div className="flex space-x-4 pt-4">
            <Link href="/order">
              <Button size="lg" variant="primary">Start a Run</Button>
            </Link>
            <Link href="/history">
              <Button size="lg" variant="secondary">Track Order</Button>
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square bg-gray-200 rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-gray-300 to-gray-100 flex items-center justify-center">
              <span className="text-gray-400 font-bold">[Image of Rider on Scooter]</span>
            </div>
          </div>
          {/* Floating ETA Badge */}
          <div className="absolute bottom-6 right-6 bg-white p-4 rounded-xl shadow-lg flex items-center space-x-4 border border-gray-100">
            <div className="w-10 h-10 bg-[var(--color-brand-orange)] rounded-full flex items-center justify-center text-white">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm">ETA: 8 Mins</p>
              <p className="text-xs text-gray-500">Arriving at Main Gate</p>
            </div>
          </div>
        </div>
      </section>

      {/* What can we fetch */}
      <section className="bg-[#F4F4F4] py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-12">
            What can <span className="border-b-4 border-[var(--color-brand-red)]">we</span> fetch for you?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Link href="/food">
              <Card className="p-8 flex flex-col items-center hover:border-[var(--color-brand-orange)] transition-colors cursor-pointer border-2 border-transparent h-full">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-500">
                  <Utensils className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Food</h3>
                <p className="text-xs text-gray-500 mt-1">Hot meals from cafeteria</p>
              </Card>
            </Link>
            <Link href="/snacks">
              <Card className="p-8 flex flex-col items-center hover:border-[var(--color-brand-orange)] transition-colors cursor-pointer border-2 border-transparent h-full">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-500">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Snacks</h3>
                <p className="text-xs text-gray-500 mt-1">Late night cravings</p>
              </Card>
            </Link>
            <Link href="/groceries">
              <Card className="p-8 flex flex-col items-center hover:border-[var(--color-brand-orange)] transition-colors cursor-pointer border-2 border-transparent h-full">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-blue-400">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Groceries</h3>
                <p className="text-xs text-gray-500 mt-1">Essential supplies</p>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Three Simple Steps */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div className="bg-slate-800 rounded-3xl aspect-[4/3] flex items-center justify-center shadow-xl relative overflow-hidden">
           <div className="absolute inset-0 flex items-center justify-center">
             <span className="text-white/50 font-bold">[Phone Map Graphic]</span>
           </div>
        </div>
        <div className="space-y-10">
          <h2 className="text-3xl font-black text-gray-900">Three Simple Steps</h2>
          
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-[var(--color-brand-orange)] text-white flex items-center justify-center font-bold flex-shrink-0">1</div>
            <div>
              <h4 className="font-bold text-gray-900">Request</h4>
              <p className="text-sm text-gray-600 mt-1">Tell us what you need and where you are. Our system instantly scouts for the nearest available courier.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-600 text-white flex items-center justify-center font-bold flex-shrink-0">2</div>
            <div>
              <h4 className="font-bold text-gray-900">Dispatch</h4>
              <p className="text-sm text-gray-600 mt-1">A verified student runner accepts your request and heads straight to the cafeteria or shop.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold flex-shrink-0">3</div>
            <div>
              <h4 className="font-bold text-gray-900">Delivery</h4>
              <p className="text-sm text-gray-600 mt-1">Track your order in real-time until it arrives at your doorstep. Fast, secure, and hassle-free.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-[#333333] py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-black text-[var(--color-brand-orange)]">15m</p>
            <p className="text-xs text-gray-400 font-bold tracking-widest mt-2 uppercase">Avg. Delivery</p>
          </div>
          <div>
            <p className="text-4xl font-black text-[var(--color-brand-orange)]">5k+</p>
            <p className="text-xs text-gray-400 font-bold tracking-widest mt-2 uppercase">Runs Completed</p>
          </div>
          <div>
            <p className="text-4xl font-black text-[var(--color-brand-orange)]">4.9</p>
            <p className="text-xs text-gray-400 font-bold tracking-widest mt-2 uppercase">Runner Rating</p>
          </div>
          <div>
            <p className="text-4xl font-black text-[var(--color-brand-orange)]">12</p>
            <p className="text-xs text-gray-400 font-bold tracking-widest mt-2 uppercase">Campus Hubs</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="bg-[var(--color-brand-orange)] rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute right-10 top-10 opacity-20 pointer-events-none">
            <Zap className="w-32 h-32 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 relative z-10">Ready to make a run?</h2>
          <p className="text-white/90 mb-10 max-w-lg mx-auto font-medium relative z-10">
            Join thousands of students who have reclaimed their study time. Get started now and get your first delivery fee waived.
          </p>
          <Link href="/order" className="relative z-10">
            <Button size="lg" className="bg-white text-[var(--color-brand-orange)] hover:bg-gray-50 rounded-full px-12 font-bold shadow-lg">
              Start My First Order
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
