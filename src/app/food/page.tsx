'use client';

import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Plus, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const FOOD_ITEMS = [
  { id: 'f1', name: 'Jollof Rice & Chicken', price: '₦2,500', source: 'Main Cafeteria', image: '/images/food_jollof_1781354091607.png' },
  { id: 'f2', name: 'Fried Rice & Beef', price: '₦2,000', source: 'Jubilee Cafeteria', image: '/images/food_fried_rice_1781354122301.png' },
  { id: 'f3', name: 'Semo & Egusi Soup', price: '₦1,800', source: 'BUPAF Cafeteria', image: '/images/food_semo_1781354202728.png' },
];

export default function FoodPage() {
  const addToCart = useAppStore((state) => state.addToCart);
  const cart = useAppStore((state) => state.cart);
  const [destination, setDestination] = useState('Male Hostel A');

  const handleAdd = (item: typeof FOOD_ITEMS[0]) => {
    addToCart({
      source: item.source,
      destination: destination,
      description: item.name,
      quantity: 1,
      category: 'food',
      image: item.image
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-[var(--color-brand-orange)]">Food Delivery</h1>
          <p className="text-gray-500 font-medium">Hot meals from your favorite cafeterias.</p>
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
          {/* We can add more options from bowenLocations here, just hardcoding a few for UI */}
        </select>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FOOD_ITEMS.map((item) => (
          <Card key={item.id} className="p-0 border-gray-200 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="w-full h-48 bg-gray-100 relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 pb-2">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                  <span className="font-black text-[var(--color-brand-orange)]">{item.price}</span>
                </div>
                <p className="text-sm text-gray-500 mb-2">From {item.source}</p>
              </div>
            </div>
            <div className="p-6 pt-0">
              <Button onClick={() => handleAdd(item)} className="w-full gap-2">
                <Plus className="w-4 h-4" /> Add to Cart
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
