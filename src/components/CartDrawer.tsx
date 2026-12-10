'use client';

import { X, Minus, Plus, MapPin, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation';

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, updateQuantity, getCartSubtotal, getCartTotal } = useCartStore();
  const router = useRouter();

  const subtotal = getCartSubtotal();
  const total = getCartTotal();
  const deliveryFee = 350;

  const handleCheckout = () => {
    closeCart();
    // In a real app, this would create an order in the DB first
    router.push('/orders/new');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <ShoppingBagIcon /> Your Order
              </h2>
              <button 
                onClick={closeCart}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Delivery Info */}
            <div className="px-6 py-4 flex items-center justify-between bg-gray-50 border-b border-gray-100 text-sm">
              <div className="flex items-center text-brand-green font-medium">
                <MapPin size={16} className="mr-1" /> Arriving at Campus Hall
              </div>
              <div className="flex items-center text-brand-orange font-bold">
                <Clock size={16} className="mr-1" /> 15 mins
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <ShoppingBagIcon className="w-16 h-16 text-gray-300 mb-4" />
                  <p className="text-lg font-medium">Your cart is empty</p>
                  <p className="text-sm">Add some items to get started!</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      className="w-20 h-20 object-cover rounded-xl bg-gray-100"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold text-gray-900">{item.name}</h3>
                          <span className="font-medium">₦{item.price.toLocaleString()}</span>
                        </div>
                        <p className="text-sm text-gray-500 line-clamp-1">{item.category}</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center bg-white rounded-md shadow-sm border border-gray-200"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="font-medium text-sm w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center bg-white rounded-md shadow-sm border border-gray-200"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Quick Checkout Toggle Mock */}
              {items.length > 0 && (
                <div className="mt-6 p-4 bg-[#e8efeb] rounded-2xl flex items-center justify-between border border-[#cce0d5]">
                  <div>
                    <h4 className="font-medium text-brand-green">Quick Checkout</h4>
                    <p className="text-xs text-brand-green/80">One-click pay for Alex Rivers</p>
                  </div>
                  <div className="w-12 h-6 bg-brand-green rounded-full p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full translate-x-6"></div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-white">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-500 text-sm">
                    <span>Subtotal</span>
                    <span>₦{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 text-sm">
                    <span>Delivery Fee</span>
                    <span>₦{deliveryFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-bold text-xl pt-3 border-t border-gray-100">
                    <span>Total</span>
                    <span className="text-brand-orange">₦{total.toLocaleString()}</span>
                  </div>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full py-4 bg-brand-orange text-white rounded-xl font-bold text-lg shadow-lg hover:bg-[#d96614] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  Confirm & Track
                </button>
                <p className="text-center text-xs text-gray-400 mt-4">
                  Secure encrypted transaction by Tradehive Pay
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ShoppingBagIcon(props: any) {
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
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
