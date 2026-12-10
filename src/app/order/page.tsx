'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { History, Rocket, Plus } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { ordersApi } from '@/lib/api';

const campusLocations = [
  "College of Law Complex",
  "College of Computing and Communication Studies Complex",
  "College of Agriculture, Engineering and Science Building",
  "University Football Pitch",
  "Campus Basketball Court",
  "Volleyball Court",
  "Tennis Court",
  "Athletics Track",
  "University Gymnasium",
  "Luke Hostel",
  "John Hostel",
  "Mark Hostel",
  "New Female Hostels",
  "Campus Main Gate 1",
  "The Senate Building",
  "Old Administrative Building",
  "Timothy Olagbemiro Library",
  "Faculty of Science and Technology Complex",
  "College of Health Sciences Complex",
  "Faculty of Humanities Block",
  "Faculty of Social and Management Sciences Block",
  "University Chapel",
  "Jubilee Cafeteria",
  "BUPAF Cafeteria"
];

function OrderForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramSource = searchParams?.get('source');
  const paramDest = searchParams?.get('destination');
  const paramDesc = searchParams?.get('desc');

  const [source, setSource] = useState(
    paramSource && campusLocations.includes(paramSource) ? paramSource : campusLocations[22] // Jubilee Cafeteria default
  );
  const [destination, setDestination] = useState(
    paramDest && campusLocations.includes(paramDest) ? paramDest : campusLocations[9] // Luke Hostel default
  );
  const [description, setDescription] = useState(paramDesc ? `Need: ${paramDesc}` : '');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'pod'>('online');

  useEffect(() => {
    if (paramSource && campusLocations.includes(paramSource)) setSource(paramSource);
    if (paramDest && campusLocations.includes(paramDest)) setDestination(paramDest);
    if (paramDesc) setDescription(`Need: ${paramDesc}`);
  }, [paramSource, paramDest, paramDesc]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await ordersApi.create({
        orderDetails: description,
        pickupLocation: source,
        deliveryLandmark: destination,
        estimatedCost: 0,
        deliveryFee: 350,
        paymentMethod
      });
      
      const createdOrderId = response?.data?.order?.id || response?.order?.id;
      if (createdOrderId) {
        router.push(`/tracking/${createdOrderId}`);
      } else {
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Failed to create order', error);
      alert('Failed to place order. Please try again.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-[#14213D] font-display">Place a Custom Order</h1>
        <p className="text-gray-500 font-medium">Quick, reliable delivery directly to your hostel room on campus.</p>
      </div>

      <div className="grid md:grid-cols-[1fr_380px] gap-8">
        {/* Main Form Area */}
        <Card className="p-6 md:p-8 border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 flex items-center">
                  <span className="w-4 text-center mr-1">📍</span> Pickup Location
                </label>
                <select 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-orange)] outline-none text-gray-900 font-medium transition-all"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                >
                  <option value="" disabled>Where is the item?</option>
                  {campusLocations.map((loc) => (
                    <option key={`src-${loc}`} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 flex items-center">
                  <span className="w-4 text-center mr-1">📍</span> Destination
                </label>
                <select 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-orange)] outline-none text-gray-900 font-medium transition-all"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  <option value="" disabled>Where should we take it?</option>
                  {campusLocations.map((loc) => (
                    <option key={`dest-${loc}`} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 flex items-center">
                <span className="w-4 text-center mr-1">📄</span> Exactly what do you want?
              </label>
              <textarea 
                required
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl min-h-[140px] focus:ring-2 focus:ring-[var(--color-brand-orange)] outline-none text-gray-900 transition-all resize-none placeholder:text-gray-400 font-medium"
                placeholder="Example: 12-Hour Rechargeable Study Fan, Type-C Cable, or Sanitary Pack"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="space-y-3 pt-4">
              <label className="text-xs font-bold text-gray-700">Payment Method</label>
              <div className="grid grid-cols-2 gap-4">
                <label className={`flex items-start p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'online' ? 'border-[var(--color-brand-orange)] ring-1 ring-[var(--color-brand-orange)] bg-white' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                  <div className="mt-0.5">
                    <input type="radio" name="payment" value="online" checked={paymentMethod === 'online'} onChange={() => setPaymentMethod('online')} className="w-4 h-4 accent-[var(--color-brand-orange)]" />
                  </div>
                  <div className="ml-3">
                    <span className="block text-sm font-bold text-gray-900">Pay Online</span>
                    <span className="block text-xs text-gray-500 mt-0.5">Instant confirmation</span>
                  </div>
                </label>

                <label className={`flex items-start p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'pod' ? 'border-[var(--color-brand-orange)] ring-1 ring-[var(--color-brand-orange)] bg-white' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                  <div className="mt-0.5">
                    <input type="radio" name="payment" value="pod" checked={paymentMethod === 'pod'} onChange={() => setPaymentMethod('pod')} className="w-4 h-4 accent-[var(--color-brand-orange)]" />
                  </div>
                  <div className="ml-3">
                    <span className="block text-sm font-bold text-gray-900">Cash/Transfer on Delivery</span>
                    <span className="block text-xs text-gray-500 mt-0.5">Pay upon hostel doorway inspection</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="pt-4">
              <Button type="submit" variant="primary" className="w-full h-14 text-lg rounded-xl gap-2 shadow-[0_8px_20px_rgba(255,90,0,0.25)]">
                <Rocket className="w-5 h-5" /> Place Order Now
              </Button>
            </div>
          </form>
        </Card>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <div className="bg-[#E8F0FE] p-6 rounded-2xl border border-blue-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-700">Recently Ordered</h3>
              <History className="w-5 h-5 text-[var(--color-brand-red)]" />
            </div>

            <div className="space-y-3">
              {[
                { name: 'Chicken & Chips', loc: 'From Buttery 1', icon: '🍔' },
                { name: 'Chilled Zobo', loc: 'From Main Cafeteria', icon: '🥤' },
              ].map((item, i) => (
                <div key={i} className="bg-white p-3 rounded-xl flex items-center justify-between border border-white shadow-sm hover:border-[var(--color-brand-orange)] transition-colors cursor-pointer group">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center text-xl">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{item.name}</h4>
                      <p className="text-[10px] text-gray-500">{item.loc}</p>
                    </div>
                  </div>
                  <div className="w-6 h-6 rounded-full border border-[var(--color-brand-orange)] text-[var(--color-brand-orange)] flex items-center justify-center group-hover:bg-[var(--color-brand-orange)] group-hover:text-white transition-colors">
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full text-center text-sm font-bold text-[var(--color-brand-red)] mt-6 hover:underline">
              View Full History &rarr;
            </button>
          </div>

          <div className="bg-black rounded-2xl overflow-hidden shadow-lg relative aspect-[4/3]">
            <div className="absolute inset-0 opacity-80 flex items-center justify-center">
               <span className="text-white/50 text-sm font-bold">[Dark Map Graphic]</span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg border border-white/20">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-bold text-sm text-gray-900">Campus Delivery Active</span>
              </div>
              <p className="text-[10px] text-gray-600 mt-0.5 ml-4">Estimated delivery to your hostel: 15-20 mins</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={
      <div className="max-w-6xl mx-auto px-6 py-16 text-center text-stone-500 font-medium">
        Loading order form...
      </div>
    }>
      <OrderForm />
    </Suspense>
  );
}
