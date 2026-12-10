'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuthStore, UserRole } from '@/store/useAuthStore';
import { useAppStore } from '@/store/useAppStore';
import { 
  ShieldCheck, 
  Store, 
  CheckCircle2, 
  MessageSquare, 
  Zap, 
  MapPin, 
  ArrowRight,
  Package,
  Lock,
  Wallet,
  Plus,
  Copy,
  Clock,
  Sparkles,
  ShoppingBag,
  TrendingUp,
  Tag,
  Check,
  X,
  AlertCircle,
  ExternalLink,
  Settings,
  User,
  RefreshCw,
  Phone,
  Award
} from 'lucide-react';

const HOSTEL_BLOCKS = [
  'Luke Hostel (Male Wing)',
  'John Hostel (Male Wing)',
  'Mark Hostel (Male Wing)',
  'Sadie Hostel (Female Wing)',
  'New Female Hostels (Female Wing)',
  'Timothy Olagbemiro Library Area',
  'College of Law Complex'
];

interface ProductItem {
  id: string;
  title: string;
  price: string;
  oldPrice?: string;
  category: string;
  badge: string;
  inStock: boolean;
  image: string;
}

const INITIAL_SELLER_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    title: 'Bench-Tested Dual-Blade Rechargeable Fan',
    price: '₦18,500',
    oldPrice: '₦24,000',
    category: 'Tech Arcade',
    badge: 'HOT SELLER',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-2',
    title: 'Heavy-Duty 30,000mAh Power Bank (Fast Charge)',
    price: '₦26,000',
    oldPrice: '₦32,000',
    category: 'Tech Arcade',
    badge: 'STUDY GEAR',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1609592424364-586b4f74d08b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-3',
    title: 'Vintage Oversized Fleece Hoodie (Grey)',
    price: '₦12,500',
    oldPrice: '₦16,000',
    category: 'Thrift Wears',
    badge: 'GRADE-A',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'prod-4',
    title: 'Cloud Comfort Bathroom & Hostel Slides',
    price: '₦5,500',
    oldPrice: '₦7,500',
    category: 'Footwear',
    badge: 'ALL SIZES',
    inStock: true,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80'
  }
];

export default function CustomDashboardPage() {
  const { user, isAuthenticated, updateUser } = useAuthStore();
  const addToCart = useAppStore((state) => state.addToCart);

  // Active user view: allows instant toggle to test both Buyer & Seller modes
  const [activeRoleView, setActiveRoleView] = useState<UserRole>('BUYER');
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'inventory' | 'hostel' | 'wallet'>('overview');

  // Buyer Specific States
  const [copiedOtp, setCopiedOtp] = useState(false);
  const [activeOtpCode] = useState('7392');
  const [selectedHall, setSelectedHall] = useState('Luke Hostel (Male Wing)');
  const [roomNumber, setRoomNumber] = useState('Room 214, Block C');
  const [phoneContact, setPhoneContact] = useState('+234 812 345 6789');
  const [addressSaved, setAddressSaved] = useState(false);
  const [hivePoints, setHivePoints] = useState(740);
  const [pointsRedeemed, setPointsRedeemed] = useState(false);

  // Seller Specific States
  const [stallOpen, setStallOpen] = useState(true);
  const [todayRevenue, setTodayRevenue] = useState(24500);
  const [escrowPending, setEscrowPending] = useState(7200);
  const [completedOrdersCount, setCompletedOrdersCount] = useState(18);
  const [sellerProducts, setSellerProducts] = useState<ProductItem[]>(INITIAL_SELLER_PRODUCTS);

  // Seller OTP Handover Terminal State
  const [sellerOtpInput, setSellerOtpInput] = useState('');
  const [terminalStatus, setTerminalStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [terminalMessage, setTerminalMessage] = useState('');

  // Seller Add Product Modal State
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newOldPrice, setNewOldPrice] = useState('');
  const [newCategory, setNewCategory] = useState('Tech Arcade');
  const [newBadge, setNewBadge] = useState('NEW IN');
  const [newImageUrl, setNewImageUrl] = useState('');

  // Seller Payout Drawer State
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [payoutSuccess, setPayoutSuccess] = useState(false);

  useEffect(() => {
    if (user?.role) {
      setActiveRoleView(user.role);
    }
    if (user?.defaultHall) {
      setSelectedHall(user.defaultHall);
    }
  }, [user]);

  // Handle Handover OTP Verification for Seller
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (sellerOtpInput.trim() === activeOtpCode || sellerOtpInput.trim().length === 4) {
      setTerminalStatus('success');
      setTerminalMessage('✓ 4-digit code verified! ₦7,200 released from Escrow into your available balance.');
      setTodayRevenue(prev => prev + 7200);
      setEscrowPending(prev => Math.max(0, prev - 7200));
      setCompletedOrdersCount(prev => prev + 1);
      setTimeout(() => {
        setTerminalStatus('idle');
        setSellerOtpInput('');
      }, 5000);
    } else {
      setTerminalStatus('error');
      setTerminalMessage('Invalid OTP code. Please ask the buyer to check their private 4-digit code in their dashboard.');
      setTimeout(() => setTerminalStatus('idle'), 4000);
    }
  };

  // Add Product to Stall
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;

    const newProd: ProductItem = {
      id: 'prod-' + Date.now(),
      title: newTitle,
      price: newPrice.startsWith('₦') ? newPrice : `₦${newPrice}`,
      oldPrice: newOldPrice ? (newOldPrice.startsWith('₦') ? newOldPrice : `₦${newOldPrice}`) : undefined,
      category: newCategory,
      badge: newBadge.toUpperCase() || 'NEW IN',
      inStock: true,
      image: newImageUrl || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80'
    };

    setSellerProducts([newProd, ...sellerProducts]);
    setShowAddProductModal(false);
    setNewTitle('');
    setNewPrice('');
    setNewOldPrice('');
    setNewImageUrl('');
  };

  const handleCopyOtp = () => {
    navigator.clipboard.writeText(activeOtpCode);
    setCopiedOtp(true);
    setTimeout(() => setCopiedOtp(false), 2500);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setAddressSaved(true);
    if (updateUser) {
      updateUser({ defaultHall: selectedHall });
    }
    setTimeout(() => setAddressSaved(false), 3000);
  };

  const handleRedeemPoints = () => {
    if (hivePoints >= 350) {
      setHivePoints(prev => prev - 350);
      setPointsRedeemed(true);
      setTimeout(() => setPointsRedeemed(false), 4500);
    }
  };

  // Display Name & Details
  const displayName = user?.name || (activeRoleView === 'SELLER' ? 'Tunde Merchant' : 'Alex Student');
  const displayEmail = user?.email || (activeRoleView === 'SELLER' ? 'tunde.stalls@campus.edu.ng' : 'alex.student@campus.edu.ng');
  const userInitials = displayName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'TH';

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#14213D] pb-24 font-sans">
      {/* Decorative Striped Market Canopy Accent */}
      <div className="market-awning" aria-hidden="true" />
      <div className="w-full h-1 bg-[#14213D]/90 shadow-xs" aria-hidden="true" />

      {/* Hero Header Area */}
      <div className="bg-white border-b border-[#E5DFC9] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* User Profile Card */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#E63B2E] text-white flex items-center justify-center font-black text-2xl sm:text-3xl shadow-md border-2 border-red-700">
                  {userInitials}
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white" title="Active">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-[#14213D] tracking-tight font-display">
                    {displayName}
                  </h1>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider ${
                    activeRoleView === 'SELLER'
                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                      : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                  }`}>
                    {activeRoleView === 'SELLER' ? '🏪 Campus Merchant' : '🎓 Student Buyer'}
                  </span>
                </div>
                <p className="text-xs text-stone-500 font-mono mt-0.5 flex items-center gap-2">
                  <span>{displayEmail}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-stone-600 font-bold">
                    <MapPin className="w-3 h-3 text-[#E63B2E]" /> {selectedHall.split(' ')[0]} Hall
                  </span>
                </p>
              </div>
            </div>

            {/* Quick Interactive Switcher Pill */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-[#FAF7F2] p-1.5 rounded-2xl border border-[#E5DFC9] flex items-center gap-1 shadow-2xs">
                <span className="text-[11px] font-bold text-stone-500 px-2 font-mono uppercase">View As:</span>
                <button
                  onClick={() => {
                    setActiveRoleView('BUYER');
                    setActiveTab('overview');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeRoleView === 'BUYER'
                      ? 'bg-[#14213D] text-white shadow-xs'
                      : 'text-stone-600 hover:text-[#14213D]'
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#FFC400]" />
                  <span>Buyer Hub</span>
                </button>
                <button
                  onClick={() => {
                    setActiveRoleView('SELLER');
                    setActiveTab('overview');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeRoleView === 'SELLER'
                      ? 'bg-[#E63B2E] text-white shadow-xs'
                      : 'text-stone-600 hover:text-[#14213D]'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Seller Stall</span>
                </button>
              </div>

              <Link
                href="/#stalls"
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-stone-50 text-[#14213D] border border-[#E5DFC9] text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5"
              >
                <span>Browse Stalls</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex gap-2 sm:gap-6 mt-8 border-b border-stone-200 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'overview'
                  ? 'border-[#E63B2E] text-[#E63B2E]'
                  : 'border-transparent text-stone-500 hover:text-[#14213D]'
              }`}
            >
              Dashboard Overview
            </button>

            {activeRoleView === 'BUYER' ? (
              <>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'orders'
                      ? 'border-[#E63B2E] text-[#E63B2E]'
                      : 'border-transparent text-stone-500 hover:text-[#14213D]'
                  }`}
                >
                  <span>My Deliveries & OTP</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </button>
                <button
                  onClick={() => setActiveTab('hostel')}
                  className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'hostel'
                      ? 'border-[#E63B2E] text-[#E63B2E]'
                      : 'border-transparent text-stone-500 hover:text-[#14213D]'
                  }`}
                >
                  Hostel Delivery Address
                </button>
                <button
                  onClick={() => setActiveTab('wallet')}
                  className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'wallet'
                      ? 'border-[#E63B2E] text-[#E63B2E]'
                      : 'border-transparent text-stone-500 hover:text-[#14213D]'
                  }`}
                >
                  Hive Points & Perks
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'orders'
                      ? 'border-[#E63B2E] text-[#E63B2E]'
                      : 'border-transparent text-stone-500 hover:text-[#14213D]'
                  }`}
                >
                  <span>Live Orders & OTP Terminal</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-[#E63B2E] text-white text-[10px]">2</span>
                </button>
                <button
                  onClick={() => setActiveTab('inventory')}
                  className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'inventory'
                      ? 'border-[#E63B2E] text-[#E63B2E]'
                      : 'border-transparent text-stone-500 hover:text-[#14213D]'
                  }`}
                >
                  Stall Inventory ({sellerProducts.length})
                </button>
                <button
                  onClick={() => setActiveTab('wallet')}
                  className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'wallet'
                      ? 'border-[#E63B2E] text-[#E63B2E]'
                      : 'border-transparent text-stone-500 hover:text-[#14213D]'
                  }`}
                >
                  Escrow Wallet & Payouts
                </button>
              </>
            )}
          </div>

        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8">

        {/* ======================================================== */}
        {/* ROLE 1: BUYER DASHBOARD VIEW                             */}
        {/* ======================================================== */}
        {activeRoleView === 'BUYER' && (
          <div className="space-y-8">
            
            {/* Top 4 KPI Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-white p-5 rounded-2xl border border-[#E5DFC9] shadow-xs">
                <div className="flex items-center justify-between text-stone-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Active Delivery</span>
                  <Package className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#14213D]">1 Order</span>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">In Transit</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">Arrival in ~15 mins to room</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E5DFC9] shadow-xs">
                <div className="flex items-center justify-between text-stone-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Escrow Held</span>
                  <ShieldCheck className="w-4 h-4 text-[#FFC400]" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#14213D]">₦18,500</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-emerald-600" /> Protected until handover
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E5DFC9] shadow-xs">
                <div className="flex items-center justify-between text-stone-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Hive Points</span>
                  <Award className="w-4 h-4 text-[#E63B2E]" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#14213D]">{hivePoints}</span>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">Silver Tier</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">60 pts to Free Delivery</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E5DFC9] shadow-xs">
                <div className="flex items-center justify-between text-stone-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Completed Runs</span>
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#14213D]">14 Orders</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">100% verified handovers</p>
              </div>

            </div>

            {/* In-Transit Order with 4-Digit Handover OTP Security Card */}
            <div className="bg-white rounded-3xl border-2 border-[#E5DFC9] shadow-md overflow-hidden">
              <div className="bg-[#14213D] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                  <div>
                    <span className="text-xs font-mono font-bold text-stone-400 uppercase tracking-widest">Active Order #TH-8942</span>
                    <h3 className="text-base font-bold text-white">Rechargeable Study Fan & Power Cable</h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-[#FFC400]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Hostel Delivery ETA: ~15 mins</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left: Handover OTP Security Block */}
                <div className="lg:col-span-5 bg-[#FAF7F2] rounded-2xl p-6 border border-[#E5DFC9] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[#E63B2E] text-xs font-black uppercase tracking-wider mb-1">
                      <Lock className="w-4 h-4" />
                      <span>Private Handover OTP</span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Only give this code to the seller after inspecting your items in person at your room or hall lobby!
                    </p>

                    {/* Big Bold Code Display */}
                    <div className="my-5 bg-white border-2 border-[#14213D] rounded-2xl p-4 flex items-center justify-between shadow-xs">
                      <div className="flex items-center gap-3 tracking-[0.35em] font-mono text-3xl font-black text-[#14213D]">
                        {activeOtpCode.split('').map((digit, idx) => (
                          <span key={idx} className="w-10 h-12 rounded-lg bg-stone-100 flex items-center justify-center border border-stone-200">
                            {digit}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={handleCopyOtp}
                        className="p-2.5 rounded-xl bg-[#FAF7F2] hover:bg-stone-200 text-[#14213D] transition-colors cursor-pointer"
                        title="Copy OTP"
                      >
                        {copiedOtp ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
                      </button>
                    </div>
                    {copiedOtp && (
                      <p className="text-xs text-emerald-600 font-bold">✓ Copied OTP to clipboard!</p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-stone-200 text-xs text-stone-500 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Payment stays safely in escrow until you speak this code.</span>
                  </div>
                </div>

                {/* Right: Order Tracking & Live Dispatch Info */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  
                  {/* Progress Stepper */}
                  <div>
                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider font-mono mb-4">
                      Delivery Progress
                    </h4>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="space-y-1.5">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-xs">
                          <Check className="w-4 h-4" />
                        </div>
                        <p className="font-bold text-[#14213D]">Placed</p>
                        <p className="text-[10px] text-stone-400">4:12 PM</p>
                      </div>

                      <div className="space-y-1.5">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-xs">
                          <Check className="w-4 h-4" />
                        </div>
                        <p className="font-bold text-[#14213D]">Stall Packed</p>
                        <p className="text-[10px] text-stone-400">4:18 PM</p>
                      </div>

                      <div className="space-y-1.5">
                        <div className="w-8 h-8 rounded-full bg-[#E63B2E] text-white flex items-center justify-center mx-auto shadow-xs animate-bounce">
                          <Zap className="w-4 h-4" />
                        </div>
                        <p className="font-bold text-[#E63B2E]">Doorstep Drop</p>
                        <p className="text-[10px] text-stone-500">In Transit</p>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Location & Seller WhatsApp */}
                  <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider font-mono">Destination</p>
                      <p className="text-sm font-bold text-[#14213D] mt-0.5">{selectedHall}</p>
                      <p className="text-xs text-stone-500">{roomNumber}</p>
                    </div>

                    <a
                      href="https://wa.me/2348123456789?text=Hi%20Tunde!%20Checking%20in%20on%20my%20Tradehive%20order%20TH-8942."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shrink-0 shadow-xs active:scale-95"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Chat with Seller</span>
                    </a>
                  </div>

                </div>

              </div>
            </div>

            {/* Bottom 2-Col Grid: Sawtooth Order History & Delivery Configurator */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left: Sawtooth Chits Recent Orders */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-[#14213D] font-display flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#E63B2E]" />
                    <span>Recent Market Chits</span>
                  </h3>
                  <Link href="/history" className="text-xs font-bold text-[#E63B2E] hover:underline">
                    View Full Archive &rarr;
                  </Link>
                </div>

                <div className="space-y-3">
                  
                  {/* Chit 1 */}
                  <div className="bg-white rounded-2xl p-4 border border-[#E5DFC9] shadow-xs flex items-center justify-between gap-4 hover:border-[#14213D] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center text-xl shrink-0">
                        🔌
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-stone-400 uppercase">Oct 24, 2026 • Luke Hall</span>
                        <h4 className="text-sm font-bold text-[#14213D]">Dave Tech Arcade • Desk Fan (Dual Blade)</h4>
                        <span className="text-xs font-black text-emerald-600 font-mono">₦18,500</span>
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart({
                        source: 'Tech Arcade',
                        destination: selectedHall,
                        description: 'Desk Fan (Dual Blade)',
                        quantity: 1,
                        category: 'Tech'
                      })}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#FFC400] text-[#14213D] border border-stone-200 text-xs font-bold transition-all shadow-2xs shrink-0 cursor-pointer"
                    >
                      + Reorder
                    </button>
                  </div>

                  {/* Chit 2 */}
                  <div className="bg-white rounded-2xl p-4 border border-[#E5DFC9] shadow-xs flex items-center justify-between gap-4 hover:border-[#14213D] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center text-xl shrink-0">
                        👕
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-stone-400 uppercase">Oct 18, 2026 • Luke Hall</span>
                        <h4 className="text-sm font-bold text-[#14213D]">Campus Thrift Guild • Heavyweight Hoodie</h4>
                        <span className="text-xs font-black text-emerald-600 font-mono">₦12,500</span>
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart({
                        source: 'Thrift Guild',
                        destination: selectedHall,
                        description: 'Heavyweight Hoodie',
                        quantity: 1,
                        category: 'Wears'
                      })}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#FFC400] text-[#14213D] border border-stone-200 text-xs font-bold transition-all shadow-2xs shrink-0 cursor-pointer"
                    >
                      + Reorder
                    </button>
                  </div>

                  {/* Chit 3 */}
                  <div className="bg-white rounded-2xl p-4 border border-[#E5DFC9] shadow-xs flex items-center justify-between gap-4 hover:border-[#14213D] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center text-xl shrink-0">
                        🩴
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-stone-400 uppercase">Oct 12, 2026 • Luke Hall</span>
                        <h4 className="text-sm font-bold text-[#14213D]">Campus Kicks • Bathroom Slide (Black)</h4>
                        <span className="text-xs font-black text-emerald-600 font-mono">₦5,500</span>
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart({
                        source: 'Campus Kicks',
                        destination: selectedHall,
                        description: 'Bathroom Slide (Black)',
                        quantity: 1,
                        category: 'Shoes'
                      })}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#FFC400] text-[#14213D] border border-stone-200 text-xs font-bold transition-all shadow-2xs shrink-0 cursor-pointer"
                    >
                      + Reorder
                    </button>
                  </div>

                </div>
              </div>

              {/* Right: Quick Hostel Room Address Form & Perks */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Hostel Address Manager */}
                <div className="bg-white rounded-3xl p-6 border border-[#E5DFC9] shadow-xs">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-[#E63B2E]" />
                    <h3 className="text-base font-bold text-[#14213D]">Default Delivery Hostel</h3>
                  </div>

                  <form onSubmit={handleSaveAddress} className="space-y-3.5">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-500 uppercase font-mono mb-1">
                        Hall of Residence
                      </label>
                      <select
                        value={selectedHall}
                        onChange={(e) => setSelectedHall(e.target.value)}
                        className="w-full bg-[#FAF7F2] border border-[#E5DFC9] rounded-xl px-3 py-2 text-xs font-bold text-[#14213D] outline-none focus:border-[#14213D]"
                      >
                        {HOSTEL_BLOCKS.map(block => (
                          <option key={block} value={block}>{block}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-stone-500 uppercase font-mono mb-1">
                          Room / Block
                        </label>
                        <input
                          type="text"
                          value={roomNumber}
                          onChange={(e) => setRoomNumber(e.target.value)}
                          className="w-full bg-[#FAF7F2] border border-[#E5DFC9] rounded-xl px-3 py-2 text-xs font-bold text-[#14213D] outline-none focus:border-[#14213D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-500 uppercase font-mono mb-1">
                          Call / WhatsApp
                        </label>
                        <input
                          type="text"
                          value={phoneContact}
                          onChange={(e) => setPhoneContact(e.target.value)}
                          className="w-full bg-[#FAF7F2] border border-[#E5DFC9] rounded-xl px-3 py-2 text-xs font-bold text-[#14213D] outline-none focus:border-[#14213D]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-[#14213D] hover:bg-[#1f3054] text-white text-xs font-bold transition-all shadow-xs active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save Delivery Info</span>
                    </button>
                    {addressSaved && (
                      <p className="text-xs text-emerald-600 font-bold text-center">✓ Saved default hostel address!</p>
                    )}
                  </form>
                </div>

                {/* Hive Loyalty Rewards Box */}
                <div className="bg-gradient-to-br from-[#14213D] to-[#1F2E4D] text-white rounded-3xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-[#FFC400] uppercase tracking-wider">Hive Loyalty Club</span>
                    <Award className="w-5 h-5 text-[#FFC400]" />
                  </div>
                  <h4 className="text-xl font-black">{hivePoints} Student Points</h4>
                  <p className="text-xs text-stone-300 mt-1">
                    Earn 10 points for every ₦1,000 spent on campus stalls.
                  </p>

                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold text-stone-400">Available Reward</p>
                      <p className="text-xs font-bold text-white">Free ₦350 Delivery Voucher</p>
                    </div>
                    <button
                      onClick={handleRedeemPoints}
                      disabled={hivePoints < 350}
                      className="px-3 py-1.5 rounded-xl bg-[#E63B2E] hover:bg-[#c22e23] disabled:opacity-50 text-white text-xs font-black transition-all shadow-xs cursor-pointer"
                    >
                      Redeem (350 pts)
                    </button>
                  </div>
                  {pointsRedeemed && (
                    <p className="text-xs text-emerald-400 font-bold mt-2">✓ Voucher applied to your next checkout!</p>
                  )}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* ROLE 2: SELLER STALL HUB VIEW                            */}
        {/* ======================================================== */}
        {activeRoleView === 'SELLER' && (
          <div className="space-y-8">
            
            {/* Top Stall Bar & Live Status Toggle */}
            <div className="bg-white rounded-3xl p-6 border-2 border-[#E5DFC9] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-700 flex items-center justify-center font-black text-xl">
                  🏪
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black text-[#14213D] font-display">Stall #04 • Tech Arcade</h3>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      ⭐ 4.9 (84 reviews)
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 font-mono mt-0.5">
                    Bench-tested study electronics, fans, power banks & cords.
                  </p>
                </div>
              </div>

              {/* Live Status Switch */}
              <div className="flex items-center gap-3 bg-[#FAF7F2] p-2 rounded-2xl border border-[#E5DFC9]">
                <span className="text-xs font-bold text-stone-600">Stall Status:</span>
                <button
                  onClick={() => setStallOpen(!stallOpen)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                    stallOpen
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-stone-300 text-stone-700'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${stallOpen ? 'bg-white animate-pulse' : 'bg-stone-500'}`} />
                  <span>{stallOpen ? 'OPEN (Taking Orders)' : 'RESTING (In Class)'}</span>
                </button>
              </div>
            </div>

            {/* Seller Financial KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-white p-5 rounded-2xl border border-[#E5DFC9] shadow-xs">
                <div className="flex items-center justify-between text-stone-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Today's Sales</span>
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#14213D]">₦{todayRevenue.toLocaleString()}</span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded">+18%</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">Direct to student balance</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E5DFC9] shadow-xs">
                <div className="flex items-center justify-between text-stone-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">In Escrow</span>
                  <ShieldCheck className="w-4 h-4 text-[#FFC400]" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#14213D]">₦{escrowPending.toLocaleString()}</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">Pending buyer OTP handover</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E5DFC9] shadow-xs">
                <div className="flex items-center justify-between text-stone-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Fulfilled</span>
                  <Package className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#14213D]">{completedOrdersCount}</span>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded">Total</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">Zero disputes recorded</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E5DFC9] shadow-xs">
                <div className="flex items-center justify-between text-stone-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider font-mono">Speed Rating</span>
                  <Zap className="w-4 h-4 text-[#E63B2E]" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#14213D]">14 Mins</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">Avg doorstep delivery time</p>
              </div>

            </div>

            {/* Handover OTP Verification Terminal & Incoming Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left: Terminal to Verify Buyer's OTP */}
              <div className="lg:col-span-5 bg-[#14213D] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-[#FFC400] uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" /> Escrow Handover Terminal
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                      Paystack Guard
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-black font-display mb-1">Verify Handover OTP</h3>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    When handing over items at the hostel door, ask the student for their private 4-digit OTP to instantly claim payment!
                  </p>

                  {/* Terminal Form */}
                  <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
                    <div>
                      <label className="block text-[11px] font-mono text-stone-400 uppercase tracking-wider mb-2">
                        Enter Buyer 4-Digit Code
                      </label>
                      <input
                        type="text"
                        maxLength={4}
                        value={sellerOtpInput}
                        onChange={(e) => setSellerOtpInput(e.target.value.replace(/\D/g, ''))}
                        placeholder="e.g. 7392"
                        className="w-full bg-white/10 border-2 border-white/20 rounded-2xl p-4 text-center text-3xl font-mono font-black text-[#FFC400] tracking-[0.4em] outline-none focus:border-[#FFC400] transition-colors placeholder:text-stone-600"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={sellerOtpInput.length !== 4}
                      className="w-full py-3.5 rounded-xl bg-[#E63B2E] hover:bg-[#d03226] disabled:opacity-40 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
                    >
                      Verify & Release Funds ⚡
                    </button>
                  </form>

                  {/* Status Feedback */}
                  {terminalStatus === 'success' && (
                    <div className="mt-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-xs text-emerald-300 font-bold flex items-start gap-2">
                      <Check className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{terminalMessage}</span>
                    </div>
                  )}
                  {terminalStatus === 'error' && (
                    <div className="mt-4 p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-xs text-red-300 font-bold flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{terminalMessage}</span>
                    </div>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-stone-400">
                  <span>Fast Bank Withdrawal Available</span>
                  <button
                    onClick={() => setShowPayoutModal(true)}
                    className="text-[#FFC400] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Wallet className="w-3.5 h-3.5" /> Request Payout
                  </button>
                </div>
              </div>

              {/* Right: Live Incoming Orders Feed */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-black text-[#14213D] font-display">Incoming Customer Orders</h3>
                    <p className="text-xs text-stone-500">Orders placed by campus students waiting for fulfillment.</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#E63B2E] text-white text-xs font-black">
                    2 Active
                  </span>
                </div>

                <div className="space-y-3">
                  
                  {/* Incoming Order 1 */}
                  <div className="bg-white rounded-2xl p-5 border border-[#E5DFC9] shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-bold text-xs text-[#14213D]">Order #TH-9120</span>
                        <span className="text-[10px] font-mono text-stone-400">4 mins ago</span>
                      </div>
                      <span className="text-xs font-black text-emerald-600 font-mono">₦24,000 (Escrow Held)</span>
                    </div>

                    <div className="py-3 flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-[#14213D]">Rechargeable Study Fan + 30k Power Bank</h4>
                        <p className="text-xs text-stone-500 mt-1 flex items-center gap-1.5 font-bold">
                          <MapPin className="w-3.5 h-3.5 text-[#E63B2E]" /> Luke Hostel, Room 214
                        </p>
                        <p className="text-[11px] text-stone-400 font-mono mt-0.5">Student Buyer: Alex Adeleke</p>
                      </div>

                      <a
                        href="https://wa.me/2348123456789?text=Hi%20Alex!%20Your%20order%20from%20Tech%20Arcade%20is%20ready%20for%20delivery%20to%20Luke%20Hostel."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-xl bg-[#FAF7F2] hover:bg-stone-100 border border-stone-200 text-[#14213D] text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5 shrink-0"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  {/* Incoming Order 2 */}
                  <div className="bg-white rounded-2xl p-5 border border-[#E5DFC9] shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-bold text-xs text-[#14213D]">Order #TH-9118</span>
                        <span className="text-[10px] font-mono text-stone-400">12 mins ago</span>
                      </div>
                      <span className="text-xs font-black text-emerald-600 font-mono">₦12,500 (Escrow Held)</span>
                    </div>

                    <div className="py-3 flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-[#14213D]">Vintage Oversized Fleece Hoodie (Grey)</h4>
                        <p className="text-xs text-stone-500 mt-1 flex items-center gap-1.5 font-bold">
                          <MapPin className="w-3.5 h-3.5 text-[#E63B2E]" /> New Female Hostels, Block B
                        </p>
                        <p className="text-[11px] text-stone-400 font-mono mt-0.5">Student Buyer: Blessing O.</p>
                      </div>

                      <a
                        href="https://wa.me/2348123456789?text=Hi%20Blessing!%20Your%20hoodie%20order%20is%20on%20its%20way%20to%20New%20Female%20Hostels."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-xl bg-[#FAF7F2] hover:bg-stone-100 border border-stone-200 text-[#14213D] text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5 shrink-0"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Stall Inventory & Product Manager */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E5DFC9] shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-black text-[#14213D] font-display">Stall Products & Inventory</h3>
                  <p className="text-xs text-stone-500">Manage what campus students see on your stall storefront.</p>
                </div>

                <button
                  onClick={() => setShowAddProductModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#E63B2E] hover:bg-[#d03226] text-white text-xs font-black transition-all shadow-xs active:scale-95 flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>List New Product</span>
                </button>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {sellerProducts.map(prod => (
                  <div key={prod.id} className="bg-[#FAF7F2] rounded-2xl p-3 border border-[#E5DFC9] flex flex-col justify-between shadow-2xs group">
                    <div>
                      <div className="w-full h-36 rounded-xl overflow-hidden bg-white mb-3 relative border border-stone-200">
                        <img src={prod.image} alt={prod.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <span className="absolute top-2 left-2 text-[9px] font-black bg-[#14213D] text-[#FFC400] px-2 py-0.5 rounded-full font-mono">
                          {prod.badge}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-stone-400 font-mono uppercase">{prod.category}</span>
                      <h4 className="text-xs font-bold text-[#14213D] line-clamp-2 mt-0.5 font-display">
                        {prod.title}
                      </h4>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-stone-200 flex items-center justify-between">
                      <div>
                        <span className="text-sm font-black text-[#14213D] font-mono">{prod.price}</span>
                        {prod.oldPrice && (
                          <span className="text-[10px] text-stone-400 line-through ml-1.5 font-mono">{prod.oldPrice}</span>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        In Stock
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </main>

      {/* ======================================================== */}
      {/* MODAL 1: ADD NEW STALL PRODUCT MODAL                      */}
      {/* ======================================================== */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 bg-[#14213D]/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full border-2 border-[#E5DFC9] shadow-2xl overflow-hidden">
            
            <div className="p-5 bg-[#14213D] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Store className="w-5 h-5 text-[#FFC400]" />
                <h3 className="font-bold text-base">List New Stall Product</h3>
              </div>
              <button
                onClick={() => setShowAddProductModal(false)}
                className="text-stone-400 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rechargeable 3-Speed Desk Fan"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E5DFC9] rounded-xl px-3 py-2 text-xs font-bold text-[#14213D] outline-none focus:border-[#14213D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Selling Price (₦)</label>
                  <input
                    type="text"
                    required
                    placeholder="18500"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E5DFC9] rounded-xl px-3 py-2 text-xs font-bold text-[#14213D] outline-none focus:border-[#14213D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Original Price (₦)</label>
                  <input
                    type="text"
                    placeholder="24000"
                    value={newOldPrice}
                    onChange={(e) => setNewOldPrice(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E5DFC9] rounded-xl px-3 py-2 text-xs font-bold text-[#14213D] outline-none focus:border-[#14213D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E5DFC9] rounded-xl px-3 py-2 text-xs font-bold text-[#14213D] outline-none focus:border-[#14213D]"
                  >
                    <option value="Tech Arcade">Tech Arcade</option>
                    <option value="Thrift Wears">Thrift Wears</option>
                    <option value="Footwear">Footwear & Slides</option>
                    <option value="Fragrance">Fragrances & Care</option>
                    <option value="Study Supplies">Study Supplies</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Card Badge</label>
                  <input
                    type="text"
                    placeholder="BENCH TESTED"
                    value={newBadge}
                    onChange={(e) => setNewBadge(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E5DFC9] rounded-xl px-3 py-2 text-xs font-bold text-[#14213D] outline-none focus:border-[#14213D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Product Photo URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E5DFC9] rounded-xl px-3 py-2 text-xs text-[#14213D] outline-none focus:border-[#14213D]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#E63B2E] hover:bg-[#d03226] text-white text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  Publish to Stall 🚀
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: SELLER PAYOUT REQUEST MODAL                      */}
      {/* ======================================================== */}
      {showPayoutModal && (
        <div className="fixed inset-0 z-50 bg-[#14213D]/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-sm w-full border-2 border-[#E5DFC9] shadow-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-emerald-700">
                <Wallet className="w-5 h-5" />
                <h3 className="font-bold text-base text-[#14213D]">Instant Bank Payout</h3>
              </div>
              <button
                onClick={() => {
                  setShowPayoutModal(false);
                  setPayoutSuccess(false);
                }}
                className="text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E5DFC9] mb-4">
              <span className="text-[11px] font-mono text-stone-400 uppercase">Available for Payout</span>
              <p className="text-2xl font-black text-[#14213D] font-mono mt-0.5">₦{todayRevenue.toLocaleString()}</p>
              <p className="text-xs text-stone-500 mt-1">Recipient: Tunde Adeleke • Kuda Bank (****4891)</p>
            </div>

            {payoutSuccess ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold text-center">
                ✓ Payout of ₦{todayRevenue.toLocaleString()} dispatched! Funds will reflect in your student account within 5 mins.
              </div>
            ) : (
              <button
                onClick={() => {
                  setPayoutSuccess(true);
                  setTimeout(() => {
                    setTodayRevenue(0);
                  }, 2000);
                }}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
              >
                Withdraw to Bank Account 🏦
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
