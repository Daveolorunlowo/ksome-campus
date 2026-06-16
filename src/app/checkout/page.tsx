'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, CreditCard, Banknote, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, removeFromCart, placeOrder, activeOrder } = useAppStore();
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('pod'); // pod or online

  const baseDeliveryFee = 350;
  const campusTax = 50;
  const total = baseDeliveryFee + campusTax;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <ShoppingCartIcon className="h-16 w-16 text-gray-400" />
        <h2 className="text-xl font-semibold">Your cart is empty</h2>
        <Link href="/order">
          <Button>Go Order Something</Button>
        </Link>
      </div>
    );
  }

  const handleCheckout = async () => {
    const orderDetails = cart.map(item => `${item.description} (x${item.quantity})`).join(', ');
    const pickupLocation = cart[0]?.source || 'Multiple Locations';
    const deliveryLandmark = cart[0]?.destination || 'Unknown';

    try {
      const res = await import('@/lib/api').then(m => m.ordersApi.create({
        orderDetails: `${orderDetails}. Instructions: ${instructions}`,
        pickupLocation,
        deliveryLandmark,
        estimatedCost: 0,
        deliveryFee: total,
        paymentMethod
      }));
      useAppStore.getState().clearCart();
      router.push(`/tracking/${res.data.order.id}`);
    } catch (err) {
      console.error(err);
      alert('Failed to place order');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <Link href="/order" className="inline-flex items-center text-sm text-gray-400 mb-8 hover:text-white hover:underline transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Order
      </Link>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card className="p-4 md:p-6">
            <CardHeader>
              <CardTitle className="text-2xl font-black text-gray-900">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-start border-b border-gray-100 pb-6 last:border-0 last:pb-0 group">
                  <div className="flex gap-4">
                    {item.image && (
                      <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.description} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">{item.description} <span className="text-[var(--color-brand-orange)]">(x{item.quantity})</span></h4>
                      <p className="text-sm text-gray-500 mt-1"><span className="text-gray-400">From:</span> {item.source}</p>
                      <p className="text-sm text-gray-500"><span className="text-gray-400">To:</span> {item.destination}</p>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-gray-500 p-2 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="p-4 md:p-6">
            <CardHeader>
              <CardTitle className="text-2xl font-black text-gray-900">Delivery Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <textarea 
                className="w-full p-4 border border-gray-200 rounded-xl min-h-[100px] focus:ring-2 focus:ring-[var(--color-brand-orange)] outline-none bg-gray-50 text-gray-900 shadow-inner hover:bg-gray-100 transition-all placeholder:text-gray-400"
                placeholder="e.g., Call me when you reach the porter's lodge"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
              />
            </CardContent>
          </Card>

          <Card className="p-4 md:p-6">
            <CardHeader>
              <CardTitle className="text-2xl font-black text-gray-900">Payment Method</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <label className={`flex items-center p-5 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'pod' ? 'border-[var(--color-brand-orange)] bg-[var(--color-brand-orange)]/10 shadow-[0_0_20px_rgba(242,116,27,0.15)]' : 'border-gray-100 bg-gray-50 hover:border-gray-200'}`}>
                <input type="radio" name="payment" value="pod" checked={paymentMethod === 'pod'} onChange={() => setPaymentMethod('pod')} className="mr-4 accent-[var(--color-brand-orange)] w-4 h-4" />
                <Banknote className={`w-6 h-6 mr-3 ${paymentMethod === 'pod' ? 'text-[var(--color-brand-orange)]' : 'text-gray-500'}`} />
                <span className={`font-semibold ${paymentMethod === 'pod' ? 'text-gray-900' : 'text-gray-500'}`}>Pay on Delivery (Cash/Transfer)</span>
              </label>
              <label className={`flex items-center p-5 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'online' ? 'border-[var(--color-brand-orange)] bg-[var(--color-brand-orange)]/10 shadow-[0_0_20px_rgba(242,116,27,0.15)]' : 'border-gray-100 bg-gray-50 hover:border-gray-200'}`}>
                <input type="radio" name="payment" value="online" checked={paymentMethod === 'online'} onChange={() => setPaymentMethod('online')} className="mr-4 accent-[var(--color-brand-orange)] w-4 h-4" />
                <CreditCard className={`w-6 h-6 mr-3 ${paymentMethod === 'online' ? 'text-[var(--color-brand-orange)]' : 'text-gray-500'}`} />
                <span className={`font-semibold ${paymentMethod === 'online' ? 'text-gray-900' : 'text-gray-500'}`}>Pay Online Now</span>
              </label>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Cost Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-gray-600">
                <span>Items Cost</span>
                <span>To be negotiated</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Base Delivery Fee</span>
                <span>₦{baseDeliveryFee}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Campus Logistics Tax</span>
                <span>₦{campusTax}</span>
              </div>
              <div className="border-t pt-4 flex justify-between font-bold text-lg">
                <span>Total Upfront</span>
                <span>₦{total}</span>
              </div>
              <Button onClick={handleCheckout} className="w-full" size="lg">
                Confirm & Request Runner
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
  )
}
