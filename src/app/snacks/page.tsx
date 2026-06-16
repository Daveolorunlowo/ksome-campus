'use client';

import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Plus, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const SNACK_ITEMS = [
  { id: 's1', name: 'Meatpie', price: '₦1,000', source: 'Buttery 1', image: '/images/snack_meatpie_1781354238347.png' },
  { id: 's3', name: 'Sausage Roll', price: '₦500', source: 'Buttery 1', image: '/images/snack_sausage_1781354290463.png' },
  { id: 's5', name: 'Doughnut', price: '₦800', source: 'Buttery 2', image: '/images/snack_doughnut_1781354342233.png' },
];

export default function SnacksPage() {
  const addToCart = useAppStore((state) => state.addToCart);
  const cart = useAppStore((state) => state.cart);
  const [destination, setDestination] = useState('Male Hostel A');

  const handleAdd = (item: typeof SNACK_ITEMS[0]) => {
    addToCart({
      source: item.source,
      destination: destination,
      description: item.name,
      quantity: 1,
      category: 'snacks',
      image: item.image
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-blue-500">Snacks & Drinks</h1>
          <p className="text-gray-500 font-medium">Quick bites for your late night cravings.</p>
        </div>
        <Link href="/checkout">
          <Button variant="secondary" className="relative">
            <ShoppingBag className="w-5 h-5 mr-2" />
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Button>
        </Link>
      </div>

      <div className="mb-6 max-w-sm">
        <label className="text-xs font-bold text-gray-700 block mb-2">Deliver to:</label>
        <select 
          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-orange)] outline-none font-medium"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        >
          <option value="Male Hostel A">Male Hostel A</option>
          <option value="Female Hostel A">Female Hostel A</option>
          <option value="College of Law Complex">College of Law Complex</option>
          <option value="Main Cafeteria">Main Cafeteria</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SNACK_ITEMS.map((item) => (
          <Card key={item.id} className="p-0 border-gray-200 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="w-full h-48 bg-gray-100 relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 pb-2">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                  <span className="font-black text-blue-500">{item.price}</span>
                </div>
                <p className="text-sm text-gray-500 mb-2">From {item.source}</p>
              </div>
            </div>
            <div className="p-6 pt-0">
              <Button onClick={() => handleAdd(item)} className="w-full gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 border-none shadow-none">
                <Plus className="w-4 h-4" /> Add to Cart
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
