'use client';

import { ArrowLeft, Check, MapPin, Navigation2, Phone, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function OrderTrackerPage() {
  const params = useParams();
  const [activeStep, setActiveStep] = useState(2); // 0: Prepping, 1: Sourced, 2: En Route, 3: Dropped Off

  // Simulate tracking progression
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    {
      title: 'Prepping',
      description: 'Your order was confirmed and prepared at 12:45 PM',
      icon: Check,
    },
    {
      title: 'Sourced',
      description: 'Samuel picked up your package at the Campus Hub',
      icon: Check,
    },
    {
      title: 'Dispatch Rider En Route',
      description: 'Estimated Arrival: 4 mins',
      icon: Navigation2,
    },
    {
      title: 'Dropped Off',
      description: 'Package will be placed at your secure location',
      icon: MapPin,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20 animate-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <Link href="/" className="p-2 -ml-2 text-brand-orange hover:bg-orange-50 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="font-bold text-lg text-brand-orange tracking-tight uppercase font-display">Tradehive</h1>
        <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden border-2 border-brand-orange">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Map Placeholder Area */}
      <div className="relative h-64 bg-gray-300 w-full overflow-hidden">
        {/* Grayscale Map Image as background */}
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80&sat=-100" 
          alt="Map" 
          className="w-full h-full object-cover grayscale opacity-60"
        />
        
        {/* Map Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent"></div>
        
        {/* Dynamic Route/Pins (Mocked) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
           <div className="bg-white px-4 py-2 rounded-full shadow-lg text-xs font-bold text-gray-700 mb-2 border border-gray-100 flex items-center gap-2">
             <div className="w-2 h-2 bg-brand-green rounded-full"></div>
             DROP OFF: DORM C
           </div>
           
           {/* Rider Pin */}
           <div className="relative mt-8">
             <div className="w-12 h-12 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(242,116,27,0.5)] z-10 relative border-4 border-white">
               <Navigation2 size={20} className="fill-white" />
             </div>
             <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-brand-orange text-white text-[10px] font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-md">
               SAMUEL IS EN ROUTE
             </div>
           </div>
        </div>

        {/* Map Controls */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-2">
          <button className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center text-gray-600">
            <MapPin size={20} />
          </button>
          <button className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center text-gray-600">
            <Navigation2 size={20} />
          </button>
        </div>
      </div>

      {/* Rider Info Card */}
      <div className="px-4 -mt-6 relative z-10">
        <div className="bg-white rounded-3xl p-5 shadow-lg border border-gray-100">
          <div className="flex items-center gap-4 mb-5">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&q=80" alt="Samuel" className="w-16 h-16 rounded-2xl object-cover" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Samuel</h2>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <span className="text-yellow-400 mr-1">★</span> 4.9 • Student Rider
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-brand-green text-brand-green font-semibold hover:bg-green-50 transition-colors">
              <MessageSquare size={18} /> Chat
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-brand-orange text-white font-semibold shadow-md hover:bg-[#d96614] transition-colors">
              <Phone size={18} /> Call
            </button>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="px-4 mt-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Delivery Timeline</h2>
          
          <div className="relative pl-4 space-y-8">
            {/* Vertical Line */}
            <div className="absolute left-[1.4rem] top-2 bottom-6 w-0.5 bg-gray-100 -z-10"></div>
            
            {/* Active Vertical Line */}
            <div 
              className="absolute left-[1.4rem] top-2 w-0.5 bg-brand-orange -z-10 transition-all duration-1000 ease-in-out"
              style={{ height: `${activeStep * 33}%` }}
            ></div>

            {steps.map((step, index) => {
              const isActive = index === activeStep;
              const isPast = index < activeStep;
              const isFuture = index > activeStep;
              
              let IconBg = 'bg-gray-100 border-gray-200 text-gray-300';
              if (isPast) IconBg = 'bg-brand-green text-white border-white shadow-sm';
              if (isActive) IconBg = 'bg-brand-orange text-white border-4 border-orange-100 shadow-md ring-4 ring-white';

              return (
                <div key={index} className={`flex gap-5 relative transition-opacity duration-300 ${isFuture ? 'opacity-50' : 'opacity-100'}`}>
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 z-10 bg-white transition-all duration-500 ${IconBg}`}>
                    <step.icon size={isPast ? 16 : 14} strokeWidth={isPast ? 3 : 2} />
                  </div>
                  <div className="pt-1">
                    <h4 className={`font-bold text-sm ${isActive ? 'text-brand-orange' : isPast ? 'text-brand-green' : 'text-gray-400'}`}>
                      {step.title}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed max-w-[200px]">
                      {step.description}
                    </p>
                    
                    {/* Progress bar for active step */}
                    {isActive && index !== steps.length - 1 && (
                      <div className="w-32 h-1.5 bg-gray-100 rounded-full mt-3 overflow-hidden">
                        <div className="h-full bg-brand-orange w-2/3 animate-pulse"></div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <hr className="my-6 border-gray-100" />
          
          {/* Order Summary mini */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs text-gray-400 font-mono">ORDER #KS-8821</span>
              <span className="text-[10px] font-bold bg-gray-200 text-gray-600 px-2 py-0.5 rounded uppercase">Paid</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-700">Study Essentials Bundle</span>
              <span className="font-medium">₦4,500</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Campus Delivery Fee</span>
              <span className="font-medium">₦350</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
