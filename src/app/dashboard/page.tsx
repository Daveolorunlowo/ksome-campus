'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Check, MapPin, Navigation, Clock, Activity, Package } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function RunnerDashboardPage() {
  const [availableRuns, setAvailableRuns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRuns = async () => {
      try {
        const res = await import('@/lib/api').then(m => m.ordersApi.getPending());
        setAvailableRuns(res.data.orders);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRuns();
    const interval = setInterval(fetchRuns, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleAccept = async (id: string) => {
    try {
      await import('@/lib/api').then(m => m.ordersApi.accept(id));
      setAvailableRuns(prev => prev.filter(run => run.id !== id));
      alert('Run accepted!');
    } catch (err) {
      console.error(err);
      alert('Failed to accept run');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Top Stats Banner */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Runner Dashboard</h1>
          <div className="flex items-center space-x-2 mt-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm font-bold text-gray-600 uppercase tracking-widest">You are Online</span>
          </div>
        </div>
        
        <div className="flex space-x-4 mt-6 md:mt-0">
          <Card className="px-6 py-4 border-gray-200 shadow-sm flex flex-col items-center">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Today's Earnings</span>
            <span className="text-xl font-black text-green-600">₦4,500</span>
          </Card>
          <Card className="px-6 py-4 border-gray-200 shadow-sm flex flex-col items-center">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Completed</span>
            <span className="text-xl font-black text-gray-900">12 Runs</span>
          </Card>
        </div>
      </div>

      <div className="grid md:grid-cols-[1fr_400px] gap-8">
        
        {/* Main Feed: Available Runs */}
        <div>
          <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center">
            Available Runs <span className="ml-3 bg-[var(--color-brand-orange)] text-white text-xs px-2 py-0.5 rounded-full">{availableRuns.length} New</span>
          </h2>

          <div className="space-y-4">
            {loading ? <p>Loading runs...</p> : availableRuns.length === 0 ? <p>No runs available right now.</p> : availableRuns.map((run, i) => (
              <Card key={run.id} className="p-6 border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">{run.id.substring(0,8)}</span>
                    <span className="text-xs font-bold text-gray-400 flex items-center"><Clock className="w-3 h-3 mr-1" /> Just now</span>
                  </div>
                  <span className="font-black text-xl text-[var(--color-brand-orange)]">₦{run.deliveryFee}</span>
                </div>

                <div className="flex items-start space-x-4 mb-6">
                  <div className="flex flex-col items-center mt-1">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <div className="w-0.5 h-8 bg-gray-200 my-1" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div>
                    <div className="mb-3">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pickup</p>
                      <p className="font-bold text-gray-900">{run.pickupLocation}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Dropoff</p>
                      <p className="font-bold text-gray-900">{run.deliveryLandmark}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 font-medium">
                    <Package className="w-4 h-4" />
                    <span>{run.orderDetails}</span>
                  </div>
                  <Button variant="primary" className="bg-[#111827] hover:bg-black text-white px-8 rounded-lg shadow-md" onClick={() => handleAccept(run.id)}>
                    Accept Run
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Active Tasks & Pro Tips */}
        <div className="space-y-6">
          
          <Card className="p-0 border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[var(--color-brand-orange)] p-4 text-white">
              <h3 className="font-black flex items-center text-lg">
                <Activity className="w-5 h-5 mr-2" /> Active Task
              </h3>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-bold text-gray-900">Order KS-899</span>
                <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded">In Transit</span>
              </div>

              <div className="relative pt-1 mb-6">
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-100">
                  <div style={{ width: "60%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-[var(--color-brand-orange)]"></div>
                </div>
                <p className="text-xs text-center font-bold text-gray-500">Heading to Male Hostel A</p>
              </div>

              {/* Map Placeholder for Active Task */}
              <div className="bg-gray-200 rounded-xl aspect-video mb-4 flex items-center justify-center border border-gray-300 relative overflow-hidden">
                <div className="absolute inset-0 opacity-40">
                  <span className="absolute inset-0 flex items-center justify-center font-bold text-gray-500">[Mini Map Route]</span>
                </div>
                <div className="w-8 h-8 bg-black rounded-full text-white flex items-center justify-center z-10 shadow-lg">
                  <Navigation className="w-4 h-4" />
                </div>
              </div>

              <Button variant="primary" className="w-full bg-green-500 hover:bg-green-600 rounded-xl shadow-lg shadow-green-500/30">
                <Check className="w-5 h-5 mr-2" /> Mark Delivered
              </Button>
            </div>
          </Card>

          <div className="bg-[#E8F0FE] rounded-2xl p-6 border border-blue-100">
            <h4 className="font-black text-blue-900 mb-2">Runner Pro Tip 💡</h4>
            <p className="text-sm text-blue-800 leading-relaxed font-medium">
              Peak hours are between 12:00 PM and 2:00 PM. Station yourself near the Main Cafeteria to get runs faster and increase your earnings.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
