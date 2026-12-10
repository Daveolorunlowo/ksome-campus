'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, CreditCard, Banknote, Trash2, ShieldCheck, Lock, CheckCircle2, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, removeFromCart } = useAppStore();
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'escrow' | 'online' | 'pod'>('escrow');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const baseDeliveryFee = 350;
  const campusTax = 50;
  const total = baseDeliveryFee + campusTax;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-4 max-w-md mx-auto text-center px-4">
        <div className="w-20 h-20 bg-orange-100/60 rounded-full flex items-center justify-center text-[var(--color-brand-orange)] mb-2">
          <ShoppingCartIcon className="h-10 w-10" />
        </div>
        <h2 className="text-2xl font-black text-stone-900">Your Basket is Empty</h2>
        <p className="text-sm text-stone-500">Browse campus merchant stalls to add school essentials, study gear, and personal care.</p>
        <Link href="/#stalls" className="w-full">
          <Button className="w-full">Browse Market Stalls</Button>
        </Link>
      </div>
    );
  }

  const handleCheckout = async () => {
    setIsSubmitting(true);
    const orderDetails = cart.map(item => `${item.description} (x${item.quantity})`).join(', ');
    const pickupLocation = cart[0]?.source || 'Multiple Locations';
    const deliveryLandmark = cart[0]?.destination || 'Unknown';

    try {
      const { ordersApi, escrowApi } = await import('@/lib/api');
      
      const res = await ordersApi.create({
        orderDetails: `${orderDetails}. Instructions: ${instructions}`,
        pickupLocation,
        deliveryLandmark,
        estimatedCost: 0,
        deliveryFee: total,
        paymentMethod: paymentMethod === 'escrow' ? 'paystack_escrow' : paymentMethod
      });

      const orderId = res?.data?.order?.id || res?.order?.id;

      // If student chose Escrow, initialize the escrow hold & generate 4-digit handover OTP
      if (paymentMethod === 'escrow' && orderId) {
        await escrowApi.initialize(orderId, 'student@campus.edu.ng');
      }

      useAppStore.getState().clearCart();
      router.push(`/tracking/${orderId}`);
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-6">
      <Link href="/order" className="inline-flex items-center text-sm font-semibold text-stone-500 mb-8 hover:text-[var(--color-brand-orange)] transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Order
      </Link>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          
          {/* Order Summary */}
          <Card className="p-4 md:p-6 border-stone-200">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-black text-stone-900">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-start border-b border-stone-100 pb-5 last:border-0 last:pb-0 group">
                  <div className="flex gap-4">
                    {item.image && (
                      <div className="w-16 h-16 bg-stone-100 rounded-xl overflow-hidden flex-shrink-0 border border-stone-200">
                        <img src={item.image} alt={item.description} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-base text-stone-900">
                        {item.description} <span className="text-[var(--color-brand-orange)] font-extrabold">(x{item.quantity})</span>
                      </h4>
                      <p className="text-xs text-stone-500 mt-1"><span className="text-stone-400">From:</span> {item.source}</p>
                      <p className="text-xs text-stone-500"><span className="text-stone-400">To:</span> {item.destination}</p>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-stone-400 p-2 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Delivery Instructions */}
          <Card className="p-4 md:p-6 border-stone-200">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-black text-stone-900">Delivery Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <textarea 
                className="w-full p-4 border border-stone-200 rounded-xl min-h-[90px] focus:ring-2 focus:ring-[var(--color-brand-orange)] outline-none bg-stone-50 text-stone-900 shadow-inner placeholder:text-stone-400 text-sm"
                placeholder="e.g., Please meet me by the hostel gate, or call 080... when you arrive."
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
              />
            </CardContent>
          </Card>

          {/* Payment Method with Escrow */}
          <Card className="p-4 md:p-6 border-stone-200">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-black text-stone-900 flex items-center justify-between">
                <span>Select Payment Method</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> 100% Anti-Scam Safe
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              
              {/* Paystack Escrow Choice */}
              <label className={`relative flex items-start p-5 border-2 rounded-2xl cursor-pointer transition-all ${
                paymentMethod === 'escrow' 
                  ? 'border-[var(--color-brand-orange)] bg-orange-50/40 shadow-sm' 
                  : 'border-stone-200 bg-white hover:border-stone-300'
              }`}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="escrow" 
                  checked={paymentMethod === 'escrow'} 
                  onChange={() => setPaymentMethod('escrow')} 
                  className="mt-1 mr-4 accent-[var(--color-brand-orange)] w-4 h-4" 
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-stone-900 text-base">Paystack Campus Escrow</span>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-orange-500 text-white px-2 py-0.5 rounded-full">
                      Recommended
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                    Funds are safely held in Secure Campus Escrow. You receive a private <strong>4-digit handover OTP</strong>. Only provide the code upon handover after inspecting your items in person!
                  </p>
                  <div className="flex items-center gap-3 mt-2.5 text-[11px] font-bold text-stone-500">
                    <span className="flex items-center gap-1 text-emerald-600"><CheckCircle2 className="w-3.5 h-3.5" /> Instant Refund Protection</span>
                    <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5 text-stone-400" /> Paystack Secured</span>
                  </div>
                </div>
              </label>

              {/* Standard Pay Online */}
              <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${
                paymentMethod === 'online' 
                  ? 'border-[var(--color-brand-orange)] bg-orange-50/20' 
                  : 'border-stone-200 bg-white hover:border-stone-300'
              }`}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="online" 
                  checked={paymentMethod === 'online'} 
                  onChange={() => setPaymentMethod('online')} 
                  className="mr-4 accent-[var(--color-brand-orange)] w-4 h-4" 
                />
                <CreditCard className={`w-5 h-5 mr-3 ${paymentMethod === 'online' ? 'text-[var(--color-brand-orange)]' : 'text-stone-400'}`} />
                <div>
                  <span className="font-bold text-sm text-stone-900 block">Pay Online Direct</span>
                  <span className="text-xs text-stone-500">Debit Card / USSD / Bank Transfer</span>
                </div>
              </label>

              {/* Pay on Delivery */}
              <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${
                paymentMethod === 'pod' 
                  ? 'border-[var(--color-brand-orange)] bg-orange-50/20' 
                  : 'border-stone-200 bg-white hover:border-stone-300'
              }`}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="pod" 
                  checked={paymentMethod === 'pod'} 
                  onChange={() => setPaymentMethod('pod')} 
                  className="mr-4 accent-[var(--color-brand-orange)] w-4 h-4" 
                />
                <Banknote className={`w-5 h-5 mr-3 ${paymentMethod === 'pod' ? 'text-[var(--color-brand-orange)]' : 'text-stone-400'}`} />
                <div>
                  <span className="font-bold text-sm text-stone-900 block">Pay on Delivery</span>
                  <span className="text-xs text-stone-500">Direct cash or mobile bank transfer upon delivery</span>
                </div>
              </label>

            </CardContent>
          </Card>
        </div>

        {/* Sidebar Cost Breakdown */}
        <div className="space-y-6">
          <Card className="sticky top-24 border-stone-200 shadow-sm">
            <CardHeader className="pb-3 border-b border-stone-100">
              <CardTitle className="text-lg font-black text-stone-900">Cost Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="flex justify-between text-sm text-stone-600">
                <span>Items Cost</span>
                <span className="font-medium text-stone-900">Items bill / receipt</span>
              </div>
              <div className="flex justify-between text-sm text-stone-600">
                <span>Base Delivery Fee</span>
                <span className="font-semibold text-stone-900">₦{baseDeliveryFee}</span>
              </div>
              <div className="flex justify-between text-sm text-stone-600">
                <span>Campus Logistics Tax</span>
                <span className="font-semibold text-stone-900">₦{campusTax}</span>
              </div>
              
              <div className="border-t border-stone-200 pt-4 flex justify-between font-black text-xl text-stone-900">
                <span>Total Delivery & Order Fee</span>
                <span className="text-[var(--color-brand-orange)]">₦{total}</span>
              </div>

              {paymentMethod === 'escrow' && (
                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-xs text-emerald-800 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Escrow Active:</strong> A 4-digit code will be generated on your order page to protect your purchase.</span>
                </div>
              )}

              <Button 
                onClick={handleCheckout} 
                className="w-full mt-2" 
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Placing Order...' : 'Place Order Now 🛍️'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ShoppingCartIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  );
}
