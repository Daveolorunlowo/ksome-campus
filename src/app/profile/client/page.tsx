'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, MapPin, CreditCard, Bell, Shield, Edit2, Plus } from 'lucide-react';

export default function ClientProfilePage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-black text-gray-900 mb-8">My Profile</h1>

      <div className="grid md:grid-cols-[300px_1fr] gap-8">
        
        {/* Left Sidebar */}
        <div className="space-y-6">
          <Card className="p-6 text-center border-gray-200 shadow-sm relative">
            <button className="absolute top-4 right-4 text-gray-400 hover:text-[var(--color-brand-orange)] transition-colors">
              <Edit2 className="w-4 h-4" />
            </button>
            <div className="w-24 h-24 bg-[var(--color-brand-orange)] rounded-full mx-auto mb-4 flex items-center justify-center text-4xl text-white font-bold shadow-lg">
              AB
            </div>
            <h2 className="text-xl font-black text-gray-900">Alex Bowen</h2>
            <p className="text-gray-500 text-sm font-medium">alex.bowen@student.bowen.edu.ng</p>
            <p className="text-gray-500 text-sm font-medium mt-1">+234 800 000 0000</p>
            
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
                <p className="text-xs font-bold text-[var(--color-brand-orange)] uppercase tracking-widest mb-1">Loyalty Tier</p>
                <p className="text-xl font-black text-gray-900">Gold Member</p>
                <p className="text-xs text-gray-500 mt-1">850 Points available</p>
              </div>
            </div>
          </Card>

          <Card className="p-2 border-gray-200 shadow-sm">
            <nav className="flex flex-col space-y-1">
              <button className="flex items-center space-x-3 px-4 py-3 text-sm font-bold text-[var(--color-brand-orange)] bg-orange-50 rounded-lg">
                <User className="w-5 h-5" />
                <span>Personal Info</span>
              </button>
              <button className="flex items-center space-x-3 px-4 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <MapPin className="w-5 h-5" />
                <span>Saved Addresses</span>
              </button>
              <button className="flex items-center space-x-3 px-4 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <CreditCard className="w-5 h-5" />
                <span>Payment Methods</span>
              </button>
              <button className="flex items-center space-x-3 px-4 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span>Notifications</span>
              </button>
              <button className="flex items-center space-x-3 px-4 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <Shield className="w-5 h-5" />
                <span>Security</span>
              </button>
            </nav>
          </Card>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          
          <Card className="p-6 md:p-8 border-gray-200 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-6">Personal Information</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700">First Name</label>
                  <input type="text" defaultValue="Alex" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-orange)] outline-none text-gray-900 font-medium transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700">Last Name</label>
                  <input type="text" defaultValue="Bowen" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-orange)] outline-none text-gray-900 font-medium transition-all" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700">Email Address</label>
                <input type="email" defaultValue="alex.bowen@student.bowen.edu.ng" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-orange)] outline-none text-gray-900 font-medium transition-all" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700">Phone Number</label>
                <input type="tel" defaultValue="+234 800 000 0000" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-orange)] outline-none text-gray-900 font-medium transition-all" />
              </div>

              <div className="pt-4">
                <Button className="px-8">Save Changes</Button>
              </div>
            </form>
          </Card>

          <Card className="p-6 md:p-8 border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black text-gray-900">Saved Addresses</h3>
              <Button variant="outline" size="sm" className="gap-2 text-[var(--color-brand-orange)] border-[var(--color-brand-orange)] hover:bg-orange-50">
                <Plus className="w-4 h-4" /> Add New
              </Button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">Male Hostel C</h4>
                    <p className="text-xs text-gray-500 mt-1">Room 204, Ground Floor</p>
                  </div>
                </div>
                <button className="text-sm font-bold text-gray-400 hover:text-gray-900">Edit</button>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">Faculty of Science</h4>
                    <p className="text-xs text-gray-500 mt-1">Computer Lab 2</p>
                  </div>
                </div>
                <button className="text-sm font-bold text-gray-400 hover:text-gray-900">Edit</button>
              </div>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}
