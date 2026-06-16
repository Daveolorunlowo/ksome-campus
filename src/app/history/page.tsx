'use client';

import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Settings, CreditCard, Bell, LogOut, CheckCircle, XCircle } from 'lucide-react';

export default function HistoryPage() {
  const pastOrders = useAppStore((state) => state.pastOrders);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid md:grid-cols-[280px_1fr] gap-8">
        
        {/* Left Sidebar Profile */}
        <div className="space-y-6">
          <Card className="p-6 text-center border-gray-200 shadow-sm">
            <div className="w-24 h-24 bg-[var(--color-brand-orange)] rounded-full mx-auto mb-4 flex items-center justify-center text-4xl text-white font-bold shadow-lg">
              AB
            </div>
            <h2 className="text-xl font-black text-gray-900">Alex Bowen</h2>
            <p className="text-gray-500 text-sm">Computer Science, 300L</p>
            
            <div className="flex justify-between border-t border-gray-100 mt-6 pt-6">
              <div className="text-center">
                <p className="text-2xl font-black text-gray-900">42</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Runs</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-[var(--color-brand-orange)]">850</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Loyalty Pts</p>
              </div>
            </div>
          </Card>

          <Card className="p-2 border-gray-200 shadow-sm">
            <nav className="flex flex-col space-y-1">
              <button className="flex items-center space-x-3 px-4 py-3 text-sm font-bold text-[var(--color-brand-orange)] bg-orange-50 rounded-lg">
                <Settings className="w-5 h-5" />
                <span>Order History</span>
              </button>
              <button className="flex items-center space-x-3 px-4 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <CreditCard className="w-5 h-5" />
                <span>Payment Methods</span>
              </button>
              <button className="flex items-center space-x-3 px-4 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span>Notifications</span>
              </button>
              <div className="h-px bg-gray-100 my-2" />
              <button className="flex items-center space-x-3 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <LogOut className="w-5 h-5" />
                <span>Log Out</span>
              </button>
            </nav>
          </Card>
        </div>

        {/* Main Content Area */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-black text-gray-900">Order History</h1>
            <select className="border border-gray-200 bg-white text-sm font-bold text-gray-600 rounded-lg px-4 py-2 outline-none">
              <option>Past 30 Days</option>
              <option>Past 3 Months</option>
              <option>2026</option>
            </select>
          </div>

          <div className="space-y-4">
            {[
              { id: 'KS-8492', desc: 'Jollof Rice & Plantain', date: 'Oct 24, 2026', total: '₦2,500', status: 'Completed', runner: 'Tunde' },
              { id: 'KS-8390', desc: 'Cold Stone Ice Cream', date: 'Oct 19, 2026', total: '₦4,500', status: 'Cancelled', runner: '-' },
              { id: 'KS-8311', desc: 'Groceries from Campus Mart', date: 'Oct 15, 2026', total: '₦8,900', status: 'Completed', runner: 'Blessing' },
            ].map((order, i) => (
              <Card key={i} className="p-6 border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between group hover:border-[var(--color-brand-orange)] transition-colors">
                <div className="flex items-start space-x-4 mb-4 md:mb-0">
                  <div className={`mt-1 ${order.status === 'Completed' ? 'text-green-500' : 'text-red-500'}`}>
                    {order.status === 'Completed' ? <CheckCircle className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{order.desc}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Order #{order.id} • {order.date} • Runner: {order.runner}
                    </p>
                    <span className={`inline-block mt-2 px-2 py-1 text-[10px] font-bold rounded ${order.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} uppercase tracking-wider`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-row md:flex-col items-center md:items-end justify-between border-t md:border-t-0 border-gray-100 pt-4 md:pt-0">
                  <span className="font-black text-xl text-gray-900 mb-2">{order.total}</span>
                  <Button variant="outline" size="sm" className="text-[var(--color-brand-orange)] border-[var(--color-brand-orange)] hover:bg-orange-50 font-bold">
                    Quick Re-order
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
