'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Store, 
  CheckCircle2, 
  MessageSquare, 
  Zap, 
  MapPin, 
  ArrowRight,
  PackageCheck,
  Lock,
  Headphones,
  Mail,
  Send,
  Building2,
  Check
} from 'lucide-react';

export const Footer = () => {
  const [subscribedEmail, setSubscribedEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribedEmail.trim()) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setSubscribedEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="mt-auto bg-[#0D1524] text-stone-300 relative border-t border-[#1E293B] overflow-hidden font-sans">
      {/* Decorative Striped Market Canopy Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#E63B2E] via-[#FFC400] to-[#E63B2E]" aria-hidden="true" />

      {/* Trust & Guarantee Ribbon */}
      <div className="border-b border-white/10 bg-[#14213D]/60 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white tracking-tight">Pay on Inspection</h4>
                <p className="text-[11px] text-stone-400 mt-0.5 leading-snug">Escrow holds funds until in-person OTP handover</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FFC400]/10 border border-[#FFC400]/20 text-[#FFC400] flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white tracking-tight">Doorstep Hostel Drop</h4>
                <p className="text-[11px] text-stone-400 mt-0.5 leading-snug">Flat ₦350 delivery to all hall blocks & wings</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                <PackageCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white tracking-tight">Verified Sellers</h4>
                <p className="text-[11px] text-stone-400 mt-0.5 leading-snug">Peer-verified student merchants & vetted gear</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white tracking-tight">Direct Support</h4>
                <p className="text-[11px] text-stone-400 mt-0.5 leading-snug">Dedicated WhatsApp desk for instant help</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Multi-Column Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Brand & Market Brief (4 Cols on Desktop) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-[#E63B2E] text-[#FFC400] flex items-center justify-center font-black text-lg shadow-sm border border-red-700 group-hover:scale-105 transition-transform">
                T
              </div>
              <div className="leading-none">
                <span className="font-extrabold text-2xl tracking-tight text-white group-hover:text-[#FFC400] transition-colors font-display">
                  Trade<span className="text-[#E63B2E]">hive</span>
                </span>
                <span className="block text-[10px] font-bold text-stone-400 tracking-wider uppercase font-mono mt-0.5">
                  Campus Marketplace
                </span>
              </div>
            </Link>

            <p className="text-xs text-stone-400 leading-relaxed font-normal max-w-sm">
              The premier student-to-student marketplace. Discover curated stalls, bench-tested electronics, thrifts, and daily essentials with verified doorstep deliveries across all halls.
            </p>

            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-stone-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Market Active • All 6 Aisles Open</span>
            </div>

            {/* WhatsApp Helpdesk */}
            <div className="pt-1">
              <a
                href="https://wa.me/2348000000000?text=Hi%20Tradehive%20Campus%20Support!%20I%20have%20an%20inquiry."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition-all shadow-xs active:scale-95 group"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>Tradehive WhatsApp Helpdesk</span>
              </a>
            </div>
          </div>

          {/* Col 1: Market Aisles (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFC400] flex items-center gap-1.5">
              <Store className="w-3.5 h-3.5" /> Market Aisles
            </h3>
            <ul className="space-y-2.5 text-xs font-medium text-stone-400">
              <li>
                <Link href="/order" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Tech Arcade & Fans</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#FFC400]" />
                </Link>
              </li>
              <li>
                <Link href="/order" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Thrift Wears & Hoodies</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#FFC400]" />
                </Link>
              </li>
              <li>
                <Link href="/order" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Campus Kicks & Slides</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#FFC400]" />
                </Link>
              </li>
              <li>
                <Link href="/groceries" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Fragrances & Beauty</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#FFC400]" />
                </Link>
              </li>
              <li>
                <Link href="/groceries" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Sanitary & Hostel Care</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#FFC400]" />
                </Link>
              </li>
              <li>
                <Link href="/order" className="hover:text-white transition-colors flex items-center justify-between group">
                  <span>Study Supplies & Bags</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#FFC400]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Hostels Covered (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFC400] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Hostels Covered
            </h3>
            <ul className="space-y-2 text-xs font-medium text-stone-400">
              <li className="flex items-center justify-between py-0.5 border-b border-white/5">
                <span>Luke Hostel</span>
                <span className="text-[10px] font-mono text-stone-500">Male Wing</span>
              </li>
              <li className="flex items-center justify-between py-0.5 border-b border-white/5">
                <span>John Hostel</span>
                <span className="text-[10px] font-mono text-stone-500">Male Wing</span>
              </li>
              <li className="flex items-center justify-between py-0.5 border-b border-white/5">
                <span>Mark Hostel</span>
                <span className="text-[10px] font-mono text-stone-500">Male Wing</span>
              </li>
              <li className="flex items-center justify-between py-0.5 border-b border-white/5">
                <span>New Female Hostels</span>
                <span className="text-[10px] font-mono text-stone-500">Female Wing</span>
              </li>
              <li className="flex items-center justify-between py-0.5 border-b border-white/5">
                <span>Sadie Hostel</span>
                <span className="text-[10px] font-mono text-stone-500">Female Wing</span>
              </li>
              <li className="flex items-center justify-between py-0.5">
                <span>Library & Central Blocks</span>
                <span className="text-[10px] font-mono text-stone-500">Academic Core</span>
              </li>
            </ul>
          </div>

          {/* Col 3: For Buyers & Sellers (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFC400] flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" /> Platform & Safety
            </h3>
            <ul className="space-y-2.5 text-xs font-medium text-stone-400">
              <li>
                <Link href="/order" className="text-white hover:text-[#FFC400] transition-colors flex items-center gap-1 font-bold">
                  <span>Place a Custom Order</span>
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white transition-colors">
                  Order Summary & Basket
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-white transition-colors">
                  My Order History
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#E63B2E] text-white font-bold">Seller</span>
                  <span>Open a Campus Stall</span>
                </Link>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  Safe Handover & OTP Policy
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  Student Buyer Protection
                </span>
              </li>
            </ul>

            {/* Restock Notification Form */}
            <div className="pt-2">
              <p className="text-[11px] font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-[#FFC400]" />
                <span>Restock Alerts & Deals</span>
              </p>
              <form onSubmit={handleSubscribe} className="flex items-center gap-1.5">
                <input
                  type="email"
                  value={subscribedEmail}
                  onChange={(e) => setSubscribedEmail(e.target.value)}
                  placeholder="student@campus.edu.ng"
                  required
                  className="bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-stone-500 outline-none focus:border-[#FFC400] flex-1 min-w-0"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-[#E63B2E] hover:bg-[#d03226] text-white text-xs font-bold transition-all shrink-0 flex items-center gap-1"
                >
                  {isSubscribed ? <Check className="w-3.5 h-3.5 text-white" /> : <Send className="w-3.5 h-3.5" />}
                </button>
              </form>
              {isSubscribed && (
                <p className="text-[10px] text-emerald-400 font-semibold mt-1">✓ You're signed up for market alerts!</p>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Legal & Attribution Strip */}
        <div className="pt-10 mt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-medium">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-center sm:text-left">
            <p>&copy; {new Date().getFullYear()} Tradehive Technologies. All rights reserved.</p>
            <span className="hidden sm:inline text-stone-600">•</span>
            <p className="text-[11px] text-stone-400 font-mono">
              The Peer-to-Peer Campus Marketplace
            </p>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center gap-4 text-[11px] text-stone-400 font-mono">
            <span className="inline-flex items-center gap-1 text-stone-300">
              <Lock className="w-3 h-3 text-emerald-400" /> Paystack Secured
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1 text-stone-300">
              <ShieldCheck className="w-3 h-3 text-[#FFC400]" /> Escrow Guarded
            </span>
          </div>

          {/* Quick Legal Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-stone-400">
            <Link href="/#stalls" className="hover:text-white transition-colors">Shop Stalls</Link>
            <Link href="/order" className="hover:text-white transition-colors">Place Order</Link>
            <Link href="/checkout" className="hover:text-white transition-colors">Checkout</Link>
            <span className="hover:text-white transition-colors cursor-pointer">Terms</span>
            <span className="hover:text-white transition-colors cursor-pointer">Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
