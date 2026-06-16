'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import { Search, MapPin, Package, Truck, CheckCircle, MessageSquare } from 'lucide-react';

const steps = [
  { id: 'FINDING_RUNNER', label: 'Finding a Runner', desc: 'Completed at 12:45 PM', icon: Search },
  { id: 'AT_SOURCE', label: 'Runner at Source', desc: 'Arrived at Bowen Canteen', icon: MapPin },
  { id: 'ACQUIRED', label: 'Item Acquired', desc: 'Tunde has picked up your order', icon: Package },
  { id: 'IN_TRANSIT', label: 'Out for Delivery', desc: 'Courier is moving to Hall of Residence', icon: Truck },
  { id: 'DELIVERED', label: 'Delivered', desc: 'Enjoy your delivery!', icon: CheckCircle },
];

export default function TrackingPage() {
  const { id } = useParams();
  const orderId = typeof id === 'string' ? id : '';
  const [activeOrder, setActiveOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;
    const fetchOrder = async () => {
      try {
        const res = await import('@/lib/api').then(m => m.ordersApi.getOrder(orderId));
        setActiveOrder(res.data.order);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
    
    // Poll for updates every 10 seconds
    const interval = setInterval(fetchOrder, 10000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (loading) return <div className="text-center py-20 font-bold">Loading...</div>;
  if (!activeOrder) {
    return <div className="text-center py-20 font-bold text-gray-500">Order not found</div>;
  }

  const currentStepIndex = Math.max(0, steps.findIndex((s) => s.id === activeOrder.status));

  return (
    <div className="max-w-6xl mx-auto py-8 px-6 space-y-6">
      
      {/* Top Map Graphic */}
      <div className="w-full h-64 bg-[#E5E7EB] rounded-2xl overflow-hidden relative border border-gray-200">
         <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <span className="font-bold text-xl">[Light Map Graphic]</span>
         </div>
         {/* Bike Icon Pin */}
         <div className="absolute right-12 top-12 w-12 h-12 bg-[var(--color-brand-orange)] rounded-full flex items-center justify-center text-white shadow-xl">
           <Truck className="w-6 h-6" />
         </div>
         <div className="absolute left-6 top-6 bg-white py-3 px-5 rounded-xl shadow-md border border-gray-100">
           <p className="text-[10px] font-bold text-gray-500 tracking-wider">ESTIMATED DELIVERY</p>
           <p className="text-2xl font-black text-[var(--color-brand-orange)] mt-1">8 mins</p>
         </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Stepper */}
        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
          <div className="flex items-center space-x-2 mb-8">
            <Package className="w-6 h-6 text-[var(--color-brand-orange)]" />
            <h2 className="text-2xl font-black text-gray-900">Live Progress</h2>
          </div>

          <div className="relative pl-6 space-y-10">
            {/* Vertical Line */}
            <div className="absolute left-[39px] top-4 bottom-4 w-1 bg-gray-100 -z-10 rounded-full" />
            <div 
              className="absolute left-[39px] top-4 w-1 bg-[var(--color-brand-orange)] -z-10 transition-all rounded-full" 
              style={{ height: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
            />

            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;
              const isFuture = index > currentStepIndex;

              return (
                <div key={step.id} className="flex items-start">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white transition-all z-10 
                    ${isCompleted ? 'bg-[var(--color-brand-orange)]' : isCurrent ? 'bg-[var(--color-brand-orange)] ring-4 ring-orange-100' : 'bg-gray-100 text-gray-400'}`}>
                    {isCompleted ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <div className="ml-6 mt-1">
                    <h3 className={`font-bold text-sm ${isFuture ? 'text-gray-400' : isCurrent ? 'text-[var(--color-brand-red)]' : 'text-gray-900'}`}>
                      {step.label}
                    </h3>
                    <p className={`text-xs mt-1 ${isFuture ? 'text-gray-300' : 'text-gray-500'}`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Profile & Summary */}
        <div className="space-y-6">
          
          {/* Runner Profile */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-14 h-14 bg-gray-200 rounded-full flex items-center justify-center text-xl overflow-hidden border-2 border-white shadow-sm">
                👨🏾‍🦱
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900 flex items-center">
                  Runner: Tunde <CheckCircle className="w-4 h-4 text-blue-500 ml-2" />
                </h3>
                <p className="text-sm font-medium text-gray-600">⭐ 4.9 (230+ runs)</p>
              </div>
            </div>
            <button className="w-full bg-[#4B5E78] hover:bg-[#3A4A60] text-white font-semibold py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors">
              <MessageSquare className="w-5 h-5" />
              <span>Chat with Runner</span>
            </button>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-gray-900">Order Summary</h2>
              <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-md">{orderId}</span>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-gray-500">🍽️</div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">{activeOrder.orderDetails}</h4>
                    <p className="text-[10px] text-gray-500 mt-0.5">{activeOrder.pickupLocation} &rarr; {activeOrder.deliveryLandmark}</p>
                  </div>
                </div>
                <span className="font-medium text-sm">₦3,500</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 flex justify-between items-center mb-6">
              <span className="font-bold text-sm text-[var(--color-brand-red)]">Delivery Fee</span>
              <span className="font-medium text-sm">₦500</span>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-2xl font-black text-gray-900">Total</span>
              <span className="text-2xl font-black text-[var(--color-brand-red)]">₦4,000</span>
            </div>
          </div>

          {/* Support */}
          <div className="bg-[#F8F3F0] rounded-2xl p-6 flex items-center space-x-4">
             <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-500 flex-shrink-0">
               <MessageSquare className="w-6 h-6" />
             </div>
             <div>
               <h4 className="font-bold text-sm text-gray-900">Need help with your order?</h4>
               <p className="text-xs text-gray-600 mt-1">Our support team is available 24/7</p>
               <button className="text-xs font-bold text-[var(--color-brand-red)] mt-2 hover:underline">Contact Campus Support</button>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
