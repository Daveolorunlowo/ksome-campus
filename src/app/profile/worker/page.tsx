'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Star, CheckCircle, Activity, Award, Navigation, ChevronRight, MapPin } from 'lucide-react';

export default function WorkerProfilePage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-black text-gray-900">Runner Profile</h1>
        <div className="flex items-center space-x-3">
          <span className="text-sm font-bold text-gray-600">Status:</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
            <span className="ml-3 text-sm font-bold text-green-600">Online</span>
          </label>
        </div>
      </div>

      <div className="grid md:grid-cols-[300px_1fr] gap-8">
        
        {/* Left Sidebar */}
        <div className="space-y-6">
          <Card className="p-6 text-center border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-20 bg-[#111827]" />
            <div className="relative w-24 h-24 bg-gray-200 rounded-full mx-auto mt-4 mb-4 flex items-center justify-center text-4xl border-4 border-white shadow-md overflow-hidden">
              👨🏾‍🦱
            </div>
            
            <div className="flex items-center justify-center space-x-1 mb-1">
              <h2 className="text-xl font-black text-gray-900">Tunde Adeyemi</h2>
              <CheckCircle className="w-4 h-4 text-blue-500" />
            </div>
            <p className="text-[var(--color-brand-orange)] text-xs font-bold uppercase tracking-widest mb-4">Verified KSOME Runner</p>
            
            <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
              <div>
                <div className="flex items-center justify-center text-yellow-500 mb-1">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  <span className="font-black text-lg text-gray-900">4.9</span>
                </div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Rating</p>
              </div>
              <div>
                <p className="font-black text-lg text-gray-900 mb-1">234</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Runs</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Achievements</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Top 10% Runner</p>
                  <p className="text-xs text-gray-500">October 2026</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Speed Demon</p>
                  <p className="text-xs text-gray-500">Avg. delivery &lt; 10m</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          
          <div className="grid sm:grid-cols-3 gap-6">
            <Card className="p-6 border-gray-200 shadow-sm">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Today's Earnings</p>
              <p className="text-3xl font-black text-green-600">₦4,500</p>
              <p className="text-xs font-bold text-green-500 mt-2 flex items-center">
                ↑ 12% vs yesterday
              </p>
            </Card>
            <Card className="p-6 border-gray-200 shadow-sm">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">This Week</p>
              <p className="text-3xl font-black text-gray-900">₦28,000</p>
              <p className="text-xs font-bold text-gray-500 mt-2">
                42 runs completed
              </p>
            </Card>
            <Card className="p-6 border-gray-200 shadow-sm bg-black text-white">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Total Balance</p>
              <p className="text-3xl font-black">₦12,500</p>
              <Button size="sm" className="w-full mt-4 bg-[var(--color-brand-orange)] hover:bg-orange-600 text-white border-none">
                Withdraw
              </Button>
            </Card>
          </div>

          <Card className="p-6 border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black text-gray-900">Operational Zones</h3>
              <Button variant="outline" size="sm" className="text-xs font-bold">Edit Zones</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-bold flex items-center">
                <MapPin className="w-3 h-3 mr-1" /> Main Campus
              </span>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-bold flex items-center">
                <MapPin className="w-3 h-3 mr-1" /> Hostels Area
              </span>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-bold flex items-center">
                <MapPin className="w-3 h-3 mr-1" /> Staff Quarters
              </span>
            </div>
          </Card>

          <Card className="p-6 border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black text-gray-900">Recent Reviews</h3>
              <a href="#" className="text-sm font-bold text-[var(--color-brand-orange)] flex items-center hover:underline">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>
            
            <div className="space-y-4">
              {[
                { name: 'Sarah', rating: 5, comment: 'Super fast! Arrived before the ETA.', time: '2 hours ago' },
                { name: 'David', rating: 5, comment: 'Very polite and made sure my food was intact.', time: 'Yesterday' },
                { name: 'Chisom', rating: 4, comment: 'Good service, slight delay at the gate.', time: '2 days ago' },
              ].map((review, i) => (
                <div key={i} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-gray-900">{review.name}</span>
                    <span className="text-xs text-gray-400">{review.time}</span>
                  </div>
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className={`w-3 h-3 ${j < review.rating ? 'fill-current' : 'text-gray-200'}`} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}
