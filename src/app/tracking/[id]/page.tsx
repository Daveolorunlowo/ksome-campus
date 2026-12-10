'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import { 
  Search, 
  MapPin, 
  Package, 
  Truck, 
  CheckCircle, 
  MessageSquare, 
  ShieldCheck, 
  Lock, 
  Copy, 
  Check, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const steps = [
  { id: 'PENDING', label: 'Order Sent to Seller', desc: 'Awaiting seller confirmation at campus stall', icon: Search },
  { id: 'ACCEPTED', label: 'Seller Preparing Order', desc: 'Seller is packing and getting items ready', icon: MapPin },
  { id: 'IN_TRANSIT', label: 'Item Dispatched / En Route', desc: 'Order is on its way to your hostel / hall', icon: Truck },
  { id: 'DELIVERED', label: 'Delivered & Completed', desc: 'Package safely handed over', icon: CheckCircle },
];

export default function TrackingPage() {
  const { id } = useParams();
  const orderId = typeof id === 'string' ? id : '';
  const [activeOrder, setActiveOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copiedOtp, setCopiedOtp] = useState(false);
  const [isActivatingEscrow, setIsActivatingEscrow] = useState(false);

  useEffect(() => {
    if (!orderId) return;
    const fetchOrder = async () => {
      try {
        const { ordersApi } = await import('@/lib/api');
        const res = await ordersApi.getOrder(orderId);
        setActiveOrder(res?.data?.order || res?.order);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
    
    // Poll for updates every 8 seconds
    const interval = setInterval(fetchOrder, 8000);
    return () => clearInterval(interval);
  }, [orderId]);

  const handleActivateEscrow = async () => {
    if (!orderId) return;
    setIsActivatingEscrow(true);
    try {
      const { escrowApi } = await import('@/lib/api');
      const res = await escrowApi.initialize(orderId);
      setActiveOrder((prev: any) => ({
        ...prev,
        escrowStatus: 'HELD_IN_ESCROW',
        pickupOtp: res.data.pickupOtp,
        paystackRef: res.data.paystackRef,
      }));
    } catch (err) {
      console.error(err);
      alert('Failed to initialize escrow');
    } finally {
      setIsActivatingEscrow(false);
    }
  };

  const handleCopyOtp = () => {
    if (activeOrder?.pickupOtp) {
      navigator.clipboard.writeText(activeOrder.pickupOtp);
      setCopiedOtp(true);
      setTimeout(() => setCopiedOtp(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-3">
        <div className="w-10 h-10 border-4 border-[var(--color-brand-orange)] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-bold text-stone-600">Connecting to Campus Marketplace...</p>
      </div>
    );
  }

  if (!activeOrder) {
    return (
      <div className="text-center py-24 space-y-4 max-w-md mx-auto px-6">
        <AlertCircle className="w-12 h-12 text-stone-400 mx-auto" />
        <h2 className="text-xl font-black text-stone-900">Order Not Found</h2>
        <p className="text-xs text-stone-500">Order #{orderId} might have expired or does not exist.</p>
        <Button onClick={() => window.location.href = '/'}>Browse Market Stalls</Button>
      </div>
    );
  }

  const currentStepIndex = Math.max(0, steps.findIndex((s) => s.id === activeOrder.status));
  const isEscrowActive = activeOrder.escrowStatus === 'HELD_IN_ESCROW' || Boolean(activeOrder.pickupOtp);
  const isDisbursed = activeOrder.escrowStatus === 'DISBURSED' || activeOrder.status === 'DELIVERED';

  return (
    <div className="max-w-6xl mx-auto py-10 px-6 space-y-8">
      
      {/* Top Banner & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold text-stone-400 uppercase tracking-widest">
              Live Campus Dispatch
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-[var(--color-brand-orange)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-orange)] animate-ping" />
              Tracking Active
            </span>
          </div>
          <h1 className="text-3xl font-black text-stone-900 tracking-tight">
            Order #{orderId.substring(0, 8)}
          </h1>
        </div>

        {/* Escrow Status Pill */}
        <div className="flex items-center gap-3">
          {isDisbursed ? (
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl border border-emerald-200 text-xs font-bold">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Escrow Disbursed • Handover Verified</span>
            </div>
          ) : isEscrowActive ? (
            <div className="flex items-center gap-2 bg-amber-50 text-amber-800 px-4 py-2 rounded-xl border border-amber-200 text-xs font-bold">
              <Lock className="w-4 h-4 text-amber-600" />
              <span>₦{activeOrder.deliveryFee + (activeOrder.estimatedCost || 0)} Held in Paystack Escrow</span>
            </div>
          ) : (
            <button 
              onClick={handleActivateEscrow}
              disabled={isActivatingEscrow}
              className="text-xs font-bold px-4 py-2 bg-stone-900 hover:bg-black text-white rounded-xl shadow-sm transition-all flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{isActivatingEscrow ? 'Activating...' : 'Activate Anti-Scam Escrow'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Escrow Handover OTP Hero Card */}
      {isEscrowActive && (
        <div className={`p-6 rounded-3xl border-2 transition-all ${
          isDisbursed 
            ? 'bg-emerald-50/50 border-emerald-200' 
            : 'bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent border-[var(--color-brand-orange)] shadow-lg shadow-orange-500/5'
        }`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className={`w-5 h-5 ${isDisbursed ? 'text-emerald-600' : 'text-[var(--color-brand-orange)]'}`} />
                <h3 className="text-lg font-black text-stone-900">
                  {isDisbursed ? 'Handover Confirmed & Escrow Released' : 'Your 4-Digit Handover OTP'}
                </h3>
              </div>
              <p className="text-xs text-stone-600 max-w-xl leading-relaxed">
                {isDisbursed 
                  ? 'Your items were inspected and the seller verified the handover code. Funds have been released to their account.'
                  : 'Keep this private! Only tell or show this 4-digit code to the seller after they arrive at your hall and you inspect your items.'}
              </p>
            </div>

            {/* OTP Display Box */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 font-mono text-3xl font-black bg-white px-5 py-3 rounded-2xl border-2 border-stone-200 shadow-sm text-stone-900 tracking-wider">
                {activeOrder.pickupOtp ? (
                  activeOrder.pickupOtp.split('').map((digit: string, i: number) => (
                    <span key={i} className="w-8 text-center text-[var(--color-brand-orange)]">{digit}</span>
                  ))
                ) : (
                  <span>••••</span>
                )}
              </div>
              {!isDisbursed && activeOrder.pickupOtp && (
                <button
                  onClick={handleCopyOtp}
                  className="p-3 bg-white hover:bg-stone-50 border border-stone-200 rounded-xl text-stone-600 transition-all shadow-sm"
                  title="Copy OTP"
                >
                  {copiedOtp ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Map & Runner Progress Graphic */}
      <div className="w-full h-56 bg-stone-100 rounded-3xl overflow-hidden relative border border-stone-200 flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
        
        {/* Animated Runner Pin */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-14 h-14 bg-[var(--color-brand-orange)] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-500/30 animate-bounce">
            <Truck className="w-7 h-7" />
          </div>
          <span className="mt-2 text-xs font-black bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-stone-200 text-stone-800 shadow-sm">
            En Route: {activeOrder.pickupLocation} &rarr; {activeOrder.deliveryLandmark}
          </span>
        </div>

        <div className="absolute left-6 top-6 bg-white/95 backdrop-blur-md py-2.5 px-4 rounded-xl shadow-sm border border-stone-200">
          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Estimated Dropoff</p>
          <p className="text-xl font-black text-[var(--color-brand-orange)] mt-0.5">8 - 12 mins</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Left: Live Stepper */}
        <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm">
          <div className="flex items-center space-x-2.5 mb-8">
            <Package className="w-6 h-6 text-[var(--color-brand-orange)]" />
            <h2 className="text-xl font-black text-stone-900">Run Milestones</h2>
          </div>

          <div className="relative pl-6 space-y-8">
            <div className="absolute left-[39px] top-4 bottom-4 w-1 bg-stone-100 -z-10 rounded-full" />
            
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;
              const isFuture = index > currentStepIndex;

              return (
                <div key={step.id} className="flex items-start">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center text-white transition-all z-10 
                    ${isCompleted 
                      ? 'bg-emerald-500 shadow-sm' 
                      : isCurrent 
                      ? 'bg-[var(--color-brand-orange)] ring-4 ring-orange-100 shadow-md' 
                      : 'bg-stone-100 text-stone-400'}`}>
                    {isCompleted ? <Check className="w-5 h-5 text-white" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <div className="ml-5 mt-1">
                    <h3 className={`font-black text-sm ${isFuture ? 'text-stone-400' : isCurrent ? 'text-[var(--color-brand-orange)]' : 'text-stone-900'}`}>
                      {step.label}
                    </h3>
                    <p className={`text-xs mt-0.5 ${isFuture ? 'text-stone-300' : 'text-stone-500'}`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Seller Info & Order Summary */}
        <div className="space-y-6">
          
          {/* Seller Profile Card */}
          <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-2xl border border-orange-200">
                👨🏾‍🎓
              </div>
              <div>
                <h3 className="font-black text-lg text-stone-900 flex items-center">
                  Seller: Tunde O. <CheckCircle className="w-4 h-4 text-emerald-500 ml-2" />
                </h3>
                <p className="text-xs font-semibold text-stone-500">Verified Student Seller • ⭐ 4.9 (240+ orders fulfilled)</p>
              </div>
            </div>

            <a 
              href={`https://wa.me/2348123456789?text=${encodeURIComponent(`Hi Tunde, checking in on my Trade Hive order #${orderId.substring(0, 6)}!`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-stone-900 hover:bg-black text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Seller</span>
            </a>
          </div>

          {/* Order Details */}
          <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h2 className="text-base font-black text-stone-900">Items & Locations</h2>
              <span className="text-xs font-mono font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                {activeOrder.paymentMethod || 'Paystack Escrow'}
              </span>
            </div>

            <div className="text-sm">
              <p className="font-bold text-stone-900">{activeOrder.orderDetails}</p>
              <p className="text-xs text-stone-500 mt-1">
                <strong>From:</strong> {activeOrder.pickupLocation} &rarr; <strong>To:</strong> {activeOrder.deliveryLandmark}
              </p>
            </div>

            <div className="border-t border-stone-100 pt-3 flex justify-between items-center text-sm">
              <span className="font-bold text-stone-500">Delivery Fee</span>
              <span className="font-black text-stone-900">₦{activeOrder.deliveryFee}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
