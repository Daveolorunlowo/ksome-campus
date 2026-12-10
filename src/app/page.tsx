'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAppStore } from '@/store/useAppStore';
import { 
  ArrowRight, 
  Check, 
  CheckCircle2, 
  Clock, 
  Plus, 
  ShoppingBag, 
  Store, 
  Zap,
  Bike,
  ShieldCheck,
  MapPin,
  Sparkles,
  Phone,
  FileText,
  AlertCircle,
  MessageSquare,
  Star
} from 'lucide-react';

const HOSTEL_OPTIONS = [
  { id: 'luke', name: 'Luke Hostel', area: 'Male Wing' },
  { id: 'john', name: 'John Hostel', area: 'Male Wing' },
  { id: 'mark', name: 'Mark Hostel', area: 'Male Wing' },
  { id: 'new_female', name: 'New Female Hostels', area: 'Female Wing' },
  { id: 'library', name: 'Timothy Olagbemiro Library', area: 'Academic Core' },
];

const MARKET_STALLS = [
  {
    id: 'gadgets',
    title: 'Gadgets & Study Electronics',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=700&q=80',
    desc: 'Bench-tested rechargeable desk fans, heavy-duty power banks, long braided cords & OTG hubs.',
    itemsCount: '28 items verified',
    stallNum: 'Stall 04 • Tech Arcade',
    trader: 'Dave Tech Hub',
    stamp: 'BENCH TESTED',
    stampColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    aisleShort: 'Tech Arcade',
    emoji: '🔌',
    href: '/order'
  },
  {
    id: 'wears',
    title: 'Campus Wears & Thrift Rack',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=700&q=80',
    desc: 'Unisex heavyweight vintage hoodies, graphic t-shirts, cargo trousers & thrift track jackets.',
    itemsCount: '45 pieces curated',
    stallNum: 'Rack 12 • Fashion Corner',
    trader: 'Campus Thrift Guild',
    stamp: 'GRADE-A COTTON',
    stampColor: 'bg-amber-100 text-amber-900 border-amber-300',
    aisleShort: 'Thrift Wears',
    emoji: '👕',
    href: '/order'
  },
  {
    id: 'shoes',
    title: 'Kicks, Crocs & Footwear',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=700&q=80',
    desc: 'Cloud-cushioned hostel bathroom slides, campus running kicks, slip-on clogs & casual slides.',
    itemsCount: '32 pairs in stock',
    stallNum: 'Stall 08 • Footwear Lane',
    trader: 'Campus Kicks Depot',
    stamp: 'ALL SIZES 37-45',
    stampColor: 'bg-blue-100 text-blue-900 border-blue-300',
    aisleShort: 'Footwear Lane',
    emoji: '👟',
    href: '/order'
  },
  {
    id: 'cosmetics',
    title: 'Cosmetics & Fragrance Bar',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80',
    desc: 'Long-lasting Arabian perfume oils, moisturizing body mists, lip glosses, deodorants & face serums.',
    itemsCount: '36 products ready',
    stallNum: 'Stall 15 • Glow Arcade',
    trader: 'Halimah Fragrance Bar',
    stamp: 'ORIGINAL OILS',
    stampColor: 'bg-pink-100 text-pink-900 border-pink-300',
    aisleShort: 'Fragrance Bar',
    emoji: '✨',
    href: '/order'
  },
  {
    id: 'sanitary',
    title: 'Sanitary & Hostel Toiletries',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80',
    desc: 'Sanitary night pads, antibacterial soaps, premium toilet rolls, washing detergents & toothpaste packs.',
    itemsCount: '50+ essentials',
    stallNum: 'Stall 02 • Care Hub',
    trader: 'Hostel Essentials Hub',
    stamp: 'SEALED HYGIENE',
    stampColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    aisleShort: 'Hostel Care',
    emoji: '🧼',
    href: '/groceries'
  },
  {
    id: 'supplies',
    title: 'Backpacks & Study Supplies',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80',
    desc: 'Waterproof laptop backpacks, hardbound lecture notebooks, Casio calculators, highlighters & sticky pads.',
    itemsCount: '24 stationery sets',
    stallNum: 'Stall 19 • Study Store',
    trader: 'Campus Academic Supply',
    stamp: 'LECTURE READY',
    stampColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    aisleShort: 'Study Store',
    emoji: '🎒',
    href: '/order'
  },
];


const FRESH_CHITS = [
  {
    id: 'fc-1',
    image: 'https://images.unsplash.com/photo-1618944847828-82e943c3bdb7?auto=format&fit=crop&w=500&q=80',
    title: '12-Hour Rechargeable Desk Study Fan',
    unit: 'Dave Tech Hub • Tested With Multimeter',
    price: '₦8,500',
    oldPrice: '₦14,000',
    category: 'order',
    source: 'Dave Tech Hub',
    badge: 'BENCH TESTED',
    badgeClass: 'bg-stone-100 text-stone-800'
  },
  {
    id: 'fc-2',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=500&q=80',
    title: 'Heavyweight Unisex Vintage Hoodie',
    unit: 'Campus Thrift Rack • 380gsm Cotton',
    price: '₦7,500',
    oldPrice: '₦12,500',
    category: 'order',
    source: 'Campus Wears & Thrift Rack',
    badge: 'CURATED VINTAGE',
    badgeClass: 'bg-red-50 text-red-800'
  },
  {
    id: 'fc-3',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80',
    title: 'Cloud-Cushioned Hostel Slides',
    unit: 'Campus Footwear • Sizes 37 - 45',
    price: '₦3,500',
    oldPrice: '₦5,500',
    category: 'order',
    source: 'Kicks, Crocs & Footwear',
    badge: 'NON-SLIP',
    badgeClass: 'bg-amber-50 text-amber-800'
  },
  {
    id: 'fc-4',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=500&q=80',
    title: 'Arabian Vanilla Perfume Oil (100ml)',
    unit: 'Glow Stall • 24hr Lasting Notes',
    price: '₦2,800',
    oldPrice: '₦4,500',
    category: 'order',
    source: 'Cosmetics & Fragrance Bar',
    badge: 'PERFUME OIL',
    badgeClass: 'bg-pink-50 text-pink-800'
  },
  {
    id: 'fc-5',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80',
    title: 'Sanitary Night Pads & Care Pack',
    unit: 'Hostel Care Stall • Discreet Handover',
    price: '₦1,200',
    oldPrice: '₦1,800',
    category: 'groceries',
    source: 'Sanitary & Hostel Toiletries',
    badge: 'ESSENTIAL',
    badgeClass: 'bg-emerald-50 text-emerald-800'
  },
  {
    id: 'fc-6',
    image: 'https://images.unsplash.com/photo-1609592424368-241857fa2382?auto=format&fit=crop&w=500&q=80',
    title: '20,000mAh Dual-Port Fast Powerbank',
    unit: 'Dave Tech Hub • Real Capacity Tested',
    price: '₦9,800',
    oldPrice: '₦16,000',
    category: 'order',
    source: 'Gadgets & Study Electronics',
    badge: '22.5W FAST',
    badgeClass: 'bg-blue-50 text-blue-800'
  },
  {
    id: 'fc-7',
    image: 'https://images.unsplash.com/photo-1608248597359-0a9697e68bc6?auto=format&fit=crop&w=500&q=80',
    title: 'Dettol Soap & Antibacterial Body Wash',
    unit: 'Hostel Supplies • Daily Hygiene Pack',
    price: '₦1,450',
    oldPrice: '₦2,200',
    category: 'groceries',
    source: 'Sanitary & Hostel Toiletries',
    badge: 'TOILETRIES',
    badgeClass: 'bg-green-50 text-green-800'
  },
  {
    id: 'fc-8',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80',
    title: 'Waterproof Laptop & Campus Backpack',
    unit: 'Study Gear • Padded 15.6" Compartment',
    price: '₦6,500',
    oldPrice: '₦10,000',
    category: 'order',
    source: 'Backpacks & Study Supplies',
    badge: 'WEATHERPROOF',
    badgeClass: 'bg-purple-50 text-purple-800'
  },
];

const TRADER_SIGNBOARDS = [
  {
    stall: 'Dave Tech Hub',
    trader: 'Dave O.',
    dept: '400L Computer Science & Robotics',
    studentId: 'CAMPUS-TECH-04',
    avatar: '👨🏾‍💻',
    headerImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    location: 'Stall 04 • Campus Tech Arcade (Near Quad)',
    status: 'Active at Workbench',
    rating: '4.98',
    reviewsCount: '142 reviews',
    ordersCount: '380+ orders fulfilled',
    quote: '"Every rechargeable fan, power bank, and cord is bench-tested with a multimeter before dispatch. No student gets stranded in a blackout."',
    tag: 'Desk Fans • Power Banks • Fast Chargers • Multi-Plugs',
    specialties: ['Rechargeable Fans', '20,000mAh Power Banks', 'Braided Type-C', 'Soldering & Fuse Repairs'],
    stamp: 'BENCH TESTED',
    stampSub: '0 DEAD BATTERIES',
    stampClass: 'border-emerald-600 text-emerald-800 bg-emerald-50/95',
    whatsappMessage: 'Hi Dave! I saw Dave Tech Hub on Tradehive. I have a question about study fans and electronics.',
    aisleHref: '/order',
    topItems: [
      {
        title: '12-Hour Rechargeable Study Fan',
        price: '₦8,500',
        badge: 'BENCH TESTED',
        image: 'https://images.unsplash.com/photo-1618944847828-82e943c3bdb7?auto=format&fit=crop&w=500&q=80',
        source: 'Dave Tech Hub'
      },
      {
        title: '20,000mAh Fast Power Bank',
        price: '₦9,800',
        badge: '22.5W FAST',
        image: 'https://images.unsplash.com/photo-1609592426867-b50a0f9a2b5e?auto=format&fit=crop&w=500&q=80',
        source: 'Dave Tech Hub'
      }
    ]
  },
  {
    stall: 'Campus Thrift & Kicks',
    trader: 'Chidinma K.',
    dept: '300L Mass Comm & Campus Stylist',
    studentId: 'CAMPUS-FSHN-12',
    avatar: '👩🏾‍🎨',
    headerImage: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80',
    location: 'Rack 12 • Student Fashion Arcade (Cafeteria Walkway)',
    status: 'Active at Rack',
    rating: '4.95',
    reviewsCount: '198 reviews',
    ordersCount: '420+ orders fulfilled',
    quote: '"Curated vintage hoodies, cargo trousers, clean sneakers, and comfortable slides at fair prices. Look sharp on campus without breaking the bank."',
    tag: 'Vintage Hoodies • Oversized Tees • Slides • Sneakers',
    specialties: ['380gsm Fleece Hoodies', 'Non-Slip EVA Slides', 'Vintage Denim', 'Graphic Tees'],
    stamp: 'CURATED VINTAGE',
    stampSub: '380GSM GRADE-A',
    stampClass: 'border-amber-600 text-amber-900 bg-amber-50/95',
    whatsappMessage: 'Hi Chidinma! I saw Campus Thrift & Kicks on Tradehive. Do you have my hoodie size in stock?',
    aisleHref: '/order',
    topItems: [
      {
        title: 'Heavyweight Unisex Vintage Hoodie',
        price: '₦7,500',
        badge: '380GSM FLEECE',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=500&q=80',
        source: 'Campus Wears & Thrift Rack'
      },
      {
        title: 'Cloud-Cushioned Hostel Slides',
        price: '₦3,500',
        badge: 'NON-SLIP EVA',
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80',
        source: 'Kicks, Crocs & Footwear'
      }
    ]
  },
  {
    stall: 'Glow & Hygiene Hub',
    trader: 'Zainab M.',
    dept: '400L Nursing Science',
    studentId: 'CAMPUS-CARE-02',
    avatar: '👩🏾‍⚕️',
    headerImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    location: 'Stall 02 • Hostel Care Lane (Near New Female Hall)',
    status: 'Active at Counter',
    rating: '4.99',
    reviewsCount: '265 reviews',
    ordersCount: '510+ runs fulfilled',
    quote: '"Discreet, swift door delivery of sanitary pads, quality skincare, perfumes, and daily bathroom toiletries directly to your hostel block."',
    tag: 'Sanitary Pads • Fragrances • Body Wash • Daily Toiletries',
    specialties: ['Night Care Sanitary Pads', 'Antibacterial Dettol Packs', 'Daily Skincare', 'Bath Essentials'],
    stamp: 'DISCREET DROP',
    stampSub: '100% SEALED CRAFT',
    stampClass: 'border-red-600 text-red-900 bg-red-50/95',
    whatsappMessage: 'Hi Zainab! I saw Glow & Hygiene Hub on Tradehive. Can I get an emergency hygiene delivery?',
    aisleHref: '/groceries',
    topItems: [
      {
        title: 'Sanitary Night Pads & Care Pack',
        price: '₦1,200',
        badge: '100% DISCREET',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80',
        source: 'Sanitary & Hostel Toiletries'
      },
      {
        title: 'Dettol Soap & Hygiene Pack',
        price: '₦1,450',
        badge: 'HYGIENE RESTOCK',
        image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=500&q=80',
        source: 'Sanitary & Hostel Toiletries'
      }
    ]
  }
];

const RECENT_CAMPUS_ORDERS = [
  { time: '2m ago', item: '12-Hour Rechargeable Study Fan', dest: 'Luke Hostel Room 114', tag: 'Bench Tested' },
  { time: '6m ago', item: 'Sanitary Night Care Pack', dest: 'New Female Hall Block B', tag: 'Discreet Sealed' },
  { time: '11m ago', item: '20,000mAh Fast Power Bank', dest: 'Library Study Desk 42', tag: 'Pre-Charged 22.5W' },
  { time: '18m ago', item: 'Cloud-Cushioned Hostel Slides', dest: 'John Hostel Room 208', tag: 'Non-Slip EVA' },
  { time: '25m ago', item: 'Heavyweight Vintage Hoodie', dest: 'Mark Hostel Room 104', tag: '380gsm Fleece' }
];

export default function HomePage() {
  const router = useRouter();
  const [selectedHostel, setSelectedHostel] = useState(HOSTEL_OPTIONS[0]);
  const [selectedStall, setSelectedStall] = useState(MARKET_STALLS[0]);
  const [activeAisle, setActiveAisle] = useState<string>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [addedChitTitle, setAddedChitTitle] = useState<string | null>(null);
  
  const addToCart = useAppStore((state) => state.addToCart);

  const displayedStalls = activeAisle === 'all'
    ? MARKET_STALLS
    : MARKET_STALLS.filter((s) => s.id === activeAisle);

  const handleAddChit = (chit: {
    source: string;
    title: string;
    category?: string;
    image: string;
  }) => {
    addToCart({
      source: chit.source,
      destination: selectedHostel.name,
      description: chit.title,
      quantity: 1,
      category: chit.category || 'order',
      image: chit.image
    });
    setAddedChitTitle(chit.title);
    setTimeout(() => {
      setAddedChitTitle((prev) => (prev === chit.title ? null : prev));
    }, 1800);
  };

  return (
    <div className="w-full bg-[#FAF7F2] text-[#14213D]">

      {/* Hero Section — Clean Craft Open-Air Market */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-24 border-b border-[#E5DFC9] overflow-hidden">
        
        {/* Full-bleed Atmospheric Campus Market Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/tradehive_hero_campus_v2.jpg"
            alt="Tradehive Campus Market"
            className="w-full h-full object-cover object-[center_35%] scale-105 filter brightness-[0.98] contrast-[1.02]"
          />
          {/* Directional gradient overlay ensuring ultra-crisp typography readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/98 via-[#FAF7F2]/92 to-[#FAF7F2]/65 md:to-[#FAF7F2]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-transparent to-[#FAF7F2]/60" />
          {/* Subtle halftone market texture */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#14213D_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Campus Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#E5DFC9] text-xs font-mono font-bold text-[#14213D] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#0F8B4C] animate-pulse" />
              <span className="text-[#E63B2E] font-bold">CAMPUS MARKET</span>
              <span className="text-stone-300">•</span>
              <span className="text-stone-600 font-medium">Open-Air Student Market</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#14213D] leading-[1.05] tracking-tight font-display">
              School essentials & wears,<br />
              <span className="text-[#E63B2E]">direct to your hostel door.</span>
            </h1>

            <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed font-normal">
              Rechargeable study fans, power banks, thrift hoodies, sneakers, perfumes, sanitary packs, and room toiletries. Negotiate fair stall prices, inspect before paying a kobo, and receive deliveries at your block in minutes.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#stalls">
                <Button size="lg" className="bg-[#E63B2E] hover:bg-[#C4261B] text-white font-bold px-7 rounded-full shadow-md flex items-center gap-2 animate-shine cursor-pointer active:scale-95 transition-all">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Browse Market Stalls</span>
                </Button>
              </a>
              <Link href="/order">
                <Button size="lg" variant="outline" className="bg-white border-stone-300 hover:border-[#14213D] text-[#14213D] font-semibold px-6 rounded-full cursor-pointer active:scale-95 transition-all">
                  <span>Request Specific Item</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>

            {/* Trust Proof Points */}
            <div className="flex flex-wrap gap-6 pt-4 text-xs font-semibold text-stone-600 border-t border-[#E5DFC9]">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#0F8B4C] stroke-[2.5]" />
                <span>Pay on delivery inspection</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#0F8B4C] stroke-[2.5]" />
                <span>Multimeter-tested gadgets</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#0F8B4C] stroke-[2.5]" />
                <span>Direct delivery to your hostel</span>
              </span>
            </div>
          </div>

          {/* Right Column: Physical Hanging Tag Spotlight Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-white rounded-2xl border border-[#E5DFC9] p-5 sm:p-6 shadow-[0_8px_30px_rgba(20,33,61,0.08)] relative transform -rotate-1 hover:rotate-0 transition-all duration-300 animate-float hover:shadow-2xl stall-card">
              
              {/* Punch eyelet & twine cord */}
              <div className="flex flex-col items-center -mt-9 mb-3 swinging-tag" aria-hidden="true">
                <div className="w-0.5 h-6 bg-[#78644A] opacity-80"></div>
                <div className="w-4 h-4 rounded-full bg-[#FAF7F2] border-[2.5px] border-[#78644A] shadow-inner"></div>
              </div>

              {/* Trader Header */}
              <div className="flex items-center justify-between pb-3 border-b border-dashed border-[#E5DFC9] mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-stone-100 border border-stone-200 text-stone-800 flex items-center justify-center font-bold text-xs font-mono">
                    DT
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#14213D] leading-tight font-display">Dave Tech Hub</h4>
                    <p className="text-[11px] text-stone-500">Stall 04 • Campus Tech Arcade</p>
                  </div>
                </div>
                <span className="hex-shape bg-[#0F8B4C] text-white text-[9px] font-bold px-2 py-0.5 tracking-wider">
                  VERIFIED
                </span>
              </div>

              {/* Product Photography Thumbnail */}
              <div className="w-full h-44 rounded-xl overflow-hidden relative border border-stone-200 mb-4 bg-stone-50">
                <img
                  src="https://images.unsplash.com/photo-1618944847828-82e943c3bdb7?auto=format&fit=crop&w=650&q=80"
                  alt="Rechargeable Study Fan"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <span className="absolute bottom-2 left-2 bg-[#14213D]/90 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-0.5 rounded border border-white/10 font-mono">
                  MULTIMETER TESTED
                </span>
                <span className="absolute top-2 right-2 bg-[#FFC400] text-[#14213D] text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                  EXAM ESSENTIAL
                </span>
              </div>

              <h3 className="font-bold text-base text-[#14213D] leading-snug font-display">
                Rechargeable 12-Hour Desk Study Fan with LED Torch & Power Output
              </h3>
              <p className="text-xs text-stone-600 mt-1 line-clamp-2 leading-relaxed">
                Quiet aerodynamic blades, emergency warm LED light, and phone charging USB port. Built to survive overnight hostel power cuts.
              </p>

              {/* Chalkboard price chit */}
              <div className="mt-4 p-3 rounded-lg bg-[#14213D] text-white flex items-baseline justify-between font-mono">
                <div>
                  <span className="text-[10px] text-stone-400 block uppercase tracking-wider">Stall Price</span>
                  <span className="text-xl font-bold text-[#FFC400]">₦8,500</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-stone-400 block uppercase tracking-wider">Market Price</span>
                  <span className="text-xs text-stone-400 line-through">₦14,000</span>
                  <span className="text-[10px] font-semibold text-emerald-400 block font-sans">Save ₦5,500</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => handleAddChit(FRESH_CHITS[0])}
                  className={`font-bold text-xs py-2.5 rounded-lg transition-all shadow-sm flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer ${
                    addedChitTitle === FRESH_CHITS[0].title
                      ? 'bg-emerald-500 text-white animate-basket-bounce'
                      : 'bg-[#FFC400] hover:bg-[#DDA500] text-[#14213D]'
                  }`}
                >
                  {addedChitTitle === FRESH_CHITS[0].title ? (
                    <>✓ Added to Basket!</>
                  ) : (
                    <><Plus className="w-3.5 h-3.5" /> Add to Basket</>
                  )}
                </button>
                <Link href="/checkout">
                  <button
                    type="button"
                    className="w-full bg-[#E63B2E] hover:bg-[#C4261B] text-white font-bold text-xs py-2.5 rounded-lg transition-all shadow-sm flex items-center justify-center gap-1 cursor-pointer"
                  >
                    Order Now <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </Link>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Fresh on the Stalls — Sawtooth Chits Strip with Real Photography */}
      <section className="bg-[#14213D] text-white py-10 border-b border-[#29364C] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2 font-display">
                <span>Fresh arrivals across campus stalls</span>
                <span className="w-2 h-2 rounded-full bg-[#0F8B4C] inline-block animate-pulse"></span>
              </h2>
              <p className="text-xs text-stone-300">
                Verified price tags directly from campus merchants. Tap any item to add to your basket & order.
              </p>
            </div>
            <Link href="/order" className="inline-flex items-center gap-1 text-xs font-semibold text-[#FFC400] hover:underline">
              <span>Looking for something specific? Place a custom order &rarr;</span>
            </Link>
          </div>

          {/* Horizontal Chits Track with Real Product Images */}
          <div className="flex gap-4 overflow-x-auto pb-4 pt-1 no-scrollbar scroll-smooth">
            {FRESH_CHITS.map((chit) => (
              <div
                key={chit.id}
                className="w-52 flex-shrink-0 bg-white text-[#14213D] rounded-t-lg sawtooth-chit p-3 pb-6 flex flex-col justify-between shadow-md hover:-translate-y-1 transition-all duration-200 border border-stone-200 cursor-pointer group"
                onClick={() => handleAddChit(chit)}
              >
                <div>
                  {/* Photo Thumbnail */}
                  <div className="w-full h-32 rounded-md overflow-hidden bg-stone-100 relative mb-2.5 border border-stone-200/80">
                    <img 
                      src={chit.image} 
                      alt={chit.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <span className={`absolute top-1.5 left-1.5 text-[8px] font-bold px-1.5 py-0.5 rounded font-mono ${chit.badgeClass}`}>
                      {chit.badge}
                    </span>
                  </div>

                  <h4 className="font-bold text-xs line-clamp-2 leading-tight group-hover:text-[#E63B2E] transition-colors font-display">
                    {chit.title}
                  </h4>
                  <p className="text-[10px] text-stone-500 mt-1 truncate">
                    {chit.unit}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-dashed border-stone-200">
                  <div className="flex items-baseline justify-between font-mono">
                    <span className="font-bold text-sm text-[#14213D]">{chit.price}</span>
                    <span className="text-[10px] text-stone-400 line-through">{chit.oldPrice}</span>
                  </div>
                  <div className={`mt-2 w-full py-1.5 rounded text-[10px] font-bold text-center transition-all flex items-center justify-center gap-1 font-sans ${
                    addedChitTitle === chit.title
                      ? 'bg-emerald-500 text-white animate-basket-bounce'
                      : 'bg-stone-100 group-hover:bg-[#FFC400] group-hover:text-[#14213D] text-[#14213D]'
                  }`}>
                    {addedChitTitle === chit.title ? (
                      <span>✓ Added!</span>
                    ) : (
                      <><Plus className="w-3 h-3" /> Add to Basket</>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Pick an Essentials Stall (Open-Air Campus Market Experience) */}
      <section id="stalls" className="py-14 md:py-20 bg-[#FAF7F2] relative border-b border-[#E5DFC9] overflow-hidden">
        {/* Subtle Market Floor Texture / Grid Guides */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#14213D_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
          
          {/* Creative Market Video Billboard & Merchant Ad Kiosk */}
          <div className="relative mb-12">
            
            {/* Hanging suspension chains/brackets at top */}
            <div className="hidden sm:flex justify-between max-w-5xl mx-auto px-12 -mb-2 pointer-events-none z-0">
              <div className="flex flex-col items-center">
                <div className="w-3 h-5 border-x-2 border-stone-400 bg-stone-300 rounded-xs shadow-xs" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#DDA500] border border-amber-900 shadow-inner -mt-1" />
              </div>
              <div className="flex flex-col items-center">
                <div className="w-3 h-5 border-x-2 border-stone-400 bg-stone-300 rounded-xs shadow-xs" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#DDA500] border border-amber-900 shadow-inner -mt-1" />
              </div>
            </div>

            {/* Handcrafted Timber Board Frame */}
            <div className="bg-[#1E130B] p-2 sm:p-3 rounded-3xl shadow-[0_20px_50px_rgba(20,33,61,0.22)] border-4 border-[#3D2211] relative overflow-hidden">
              
              {/* Corner Brass Rivets */}
              <div className="absolute top-3 left-3 w-3 h-3 rounded-full bg-[#FFC400] border border-[#8C5824] shadow-xs flex items-center justify-center text-[7px] font-black text-[#5C3A1E] z-10 pointer-events-none">+</div>
              <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-[#FFC400] border border-[#8C5824] shadow-xs flex items-center justify-center text-[7px] font-black text-[#5C3A1E] z-10 pointer-events-none">+</div>
              <div className="absolute bottom-3 left-3 w-3 h-3 rounded-full bg-[#FFC400] border border-[#8C5824] shadow-xs flex items-center justify-center text-[7px] font-black text-[#5C3A1E] z-10 pointer-events-none">+</div>
              <div className="absolute bottom-3 right-3 w-3 h-3 rounded-full bg-[#FFC400] border border-[#8C5824] shadow-xs flex items-center justify-center text-[7px] font-black text-[#5C3A1E] z-10 pointer-events-none">+</div>

              {/* Advert Space: Only the Video with Live Indicator */}
              <div className="w-full rounded-2xl overflow-hidden bg-black relative aspect-[16/9] sm:aspect-[21/9] md:aspect-[2.35/1] max-h-[460px] flex items-center justify-center shadow-2xl group/ad">
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono font-bold shadow-lg pointer-events-none">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  <span className="text-[#FFC400]">CAMPUS STALL BROADCAST</span>
                </div>

                <video
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                  poster="https://images.unsplash.com/photo-1618944847828-82e943c3bdb7?auto=format&fit=crop&w=1200&q=80"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  controlsList="nodownload"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>

          {/* Interactive Stall Directory Aisle Filter */}
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E5DFC9] shadow-xs">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#E63B2E] uppercase tracking-wider block">
                Interactive Stall Directory
              </span>
              <p className="text-xs font-bold text-[#14213D] font-display">
                Filter stalls by campus merchandise aisle:
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
              <button
                type="button"
                onClick={() => setActiveAisle('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all duration-200 shrink-0 cursor-pointer active:scale-95 ${
                  activeAisle === 'all'
                    ? 'bg-[#FFC400] text-[#14213D] shadow-xs scale-105'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                }`}
              >
                ✨ All Aisles (6)
              </button>

              {MARKET_STALLS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveAisle(s.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all duration-200 shrink-0 cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                    activeAisle === s.id
                      ? 'bg-[#14213D] text-[#FFC400] shadow-xs scale-105'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                  }`}
                >
                  <span>{s.emoji}</span>
                  <span>{s.aisleShort}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 6 Stall Tiles with Real Mini Awnings & Authentic Merchant Signs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedStalls.map((stall) => (
              <Link key={stall.id} href={stall.href} className="stall-card block group h-full">
                <div className="h-full rounded-2xl border-2 border-[#E5DFC9] bg-white shadow-sm hover:shadow-2xl hover:border-[#14213D] hover:-translate-y-2 transition-all duration-300 relative flex flex-col justify-between overflow-hidden">
                  
                  {/* Miniature Striped Awning Overhang for this Stall */}
                  <div className="stall-mini-canopy" />

                  {/* Stall Photo Header */}
                  <div className="w-full h-44 sm:h-48 overflow-hidden relative bg-stone-100 border-b border-stone-100">
                    <img
                      src={stall.image}
                      alt={stall.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
                    
                    {/* Physical Stall Signplate */}
                    <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded bg-[#14213D]/90 text-white backdrop-blur-sm border border-white/15 shadow-sm">
                        {stall.stallNum}
                      </span>
                    </div>
                    
                    {/* Quality Stamp */}
                    <span className={`absolute top-2.5 left-3 text-[9px] font-bold font-mono px-2 py-0.5 rounded border shadow-sm backdrop-blur-xs ${stall.stampColor}`}>
                      ✓ {stall.stamp}
                    </span>

                    {/* Stock counter */}
                    <span className="absolute top-2.5 right-3 text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-white/95 text-[#14213D] shadow-sm font-sans">
                      {stall.itemsCount}
                    </span>
                  </div>

                  {/* Stall Details */}
                  <div className="p-5 flex flex-col justify-between flex-grow bg-white">
                    <div>
                      {/* Trader credit line */}
                      <div className="flex items-center justify-between text-[11px] font-mono text-stone-500 mb-1.5">
                        <span className="font-semibold text-stone-700 flex items-center gap-1">
                          <Store className="w-3 h-3 text-[#E63B2E]" /> {stall.trader}
                        </span>
                        <span className="text-emerald-700 font-bold text-[10px] uppercase">Active</span>
                      </div>

                      <h3 className="font-bold text-base text-[#14213D] group-hover:text-[#E63B2E] transition-colors font-display">
                        {stall.title}
                      </h3>
                      <p className="text-xs text-stone-600 mt-1.5 leading-relaxed font-normal">
                        {stall.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold">
                      <span className="text-[11px] text-stone-500 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3 text-stone-400" /> Direct Hostel Delivery
                      </span>
                      <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform text-[#E63B2E] font-bold">
                        Step into Stall &rarr;
                      </span>
                    </div>
                  </div>

                </div>
              </Link>
            ))}
          </div>

          {/* Market Ordering Assurance Footer Strip */}
          <div className="mt-12 bg-white rounded-2xl border border-[#E5DFC9] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-[#E63B2E] flex items-center justify-center shrink-0 font-bold text-sm border border-red-100">
                🧺
              </div>
              <div>
                <h4 className="font-bold text-xs text-[#14213D] uppercase font-mono tracking-wider">Multi-Stall Order Basket</h4>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  Mix study fans, kicks, and toiletries from different stalls into one unified order.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center shrink-0 font-bold text-sm border border-amber-100">
                🔌
              </div>
              <div>
                <h4 className="font-bold text-xs text-[#14213D] uppercase font-mono tracking-wider">Stall Counter Quality Check</h4>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  Every item is bench-tested with multimeters and inspected at the stall counter before packaging.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#0F8B4C] flex items-center justify-center shrink-0 font-bold text-sm border border-emerald-100">
                🚪
              </div>
              <div>
                <h4 className="font-bold text-xs text-[#14213D] uppercase font-mono tracking-wider">Hostel Doorstep Delivery</h4>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  Delivered right to your hostel block door. Inspect the item in person before confirming payment.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Tradehive Signature Collegiate Collage & Campus Market Showcase (Option 1) */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#FAF7F2] to-white border-y border-[#E5DFC9] relative overflow-hidden">
        
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#14213D_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
          
          {/* Live Campus Orders Marquee */}
          <div className="mb-10 bg-[#14213D] text-white rounded-2xl p-3 sm:p-3.5 shadow-sm border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs overflow-hidden">
            <div className="flex items-center gap-2 shrink-0 z-10 bg-[#14213D] pr-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-mono font-bold text-[11px] uppercase tracking-wider text-[#FFC400] flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 text-[#FFC400]" />
                Recent Campus Orders:
              </span>
            </div>
            
            <div className="overflow-hidden flex-1 w-full">
              <div className="animate-marquee gap-4 font-mono text-[11px] text-stone-300">
                {[...RECENT_CAMPUS_ORDERS, ...RECENT_CAMPUS_ORDERS, ...RECENT_CAMPUS_ORDERS].map((order, idx) => (
                  <div key={idx} className="flex items-center gap-2 shrink-0 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-[#FFC400]/40 transition-colors">
                    <span className="text-emerald-400 font-bold">{order.time}</span>
                    <span className="text-white font-semibold">{order.item}</span>
                    <span className="text-stone-400">&rarr;</span>
                    <span className="text-[#FFC400] font-bold">{order.dest}</span>
                    <span className="text-stone-400">({order.tag})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="text-xs font-mono font-bold text-[#E63B2E] uppercase tracking-wider inline-flex items-center gap-1.5 bg-red-50 px-3 py-1 rounded-full border border-red-100">
              <Sparkles className="w-3.5 h-3.5 text-[#E63B2E]" />
              <span>The Student-Powered Marketplace</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#14213D] font-display tracking-tight leading-tight">
              Everything you need on campus,<br className="hidden sm:inline" />
              <span className="text-[#E63B2E]">written into one Hive.</span>
            </h2>
            <p className="text-sm sm:text-base text-stone-600 font-normal leading-relaxed max-w-2xl mx-auto">
              Rechargeable desk fans, high-capacity power banks, heavyweight thrift hoodies, kicks, and hostel care packs. Real campus stalls, verified student merchants, direct delivery to your room.
            </p>
          </div>

          {/* THE MASTERPIECE: Option 1 Tradehive Collage Showcase */}
          <div className="w-full bg-[#1E130B] p-3 sm:p-4 md:p-5 rounded-3xl shadow-[0_20px_60px_rgba(20,33,61,0.18)] border-4 border-[#3D2211] relative overflow-hidden group">
            
            {/* Corner Brass Rivets */}
            <div className="absolute top-3 left-3 w-3 h-3 rounded-full bg-[#FFC400] border border-[#8C5824] shadow-xs flex items-center justify-center text-[7px] font-black text-[#5C3A1E] z-10 pointer-events-none">+</div>
            <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-[#FFC400] border border-[#8C5824] shadow-xs flex items-center justify-center text-[7px] font-black text-[#5C3A1E] z-10 pointer-events-none">+</div>
            <div className="absolute bottom-3 left-3 w-3 h-3 rounded-full bg-[#FFC400] border border-[#8C5824] shadow-xs flex items-center justify-center text-[7px] font-black text-[#5C3A1E] z-10 pointer-events-none">+</div>
            <div className="absolute bottom-3 right-3 w-3 h-3 rounded-full bg-[#FFC400] border border-[#8C5824] shadow-xs flex items-center justify-center text-[7px] font-black text-[#5C3A1E] z-10 pointer-events-none">+</div>

            {/* Inner Collage Frame */}
            <div className="w-full rounded-2xl overflow-hidden bg-[#FAF7F2] relative border-2 border-white/20 shadow-inner">
              
              {/* Mini Market Canopy Header */}
              <div className="stall-mini-canopy" />

              {/* Main Collage Graphic (Option 1) */}
              <div className="w-full relative aspect-[16/9] md:aspect-[21/9] flex items-center justify-center overflow-hidden bg-[#FAF7F2]">
                <img
                  src="/tradehive_editorial_collage.jpg"
                  alt="Tradehive Student Essentials Collage Artwork"
                  className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700"
                  loading="eager"
                />
              </div>

              {/* Sub-bar beneath collage */}
              <div className="bg-[#14213D] text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 font-mono text-xs border-t border-white/10">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E63B2E] animate-pulse" />
                  <span className="font-bold text-white text-xs sm:text-sm font-display tracking-wide">
                    TRADEHIVE • STUDENT CAMPUS EDITION
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-stone-300 text-[11px]">
                  <span className="flex items-center gap-1.5 text-[#FFC400]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> 6 Merchant Aisles
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <Clock className="w-3.5 h-3.5" /> Direct Hostel Delivery
                  </span>
                  <span className="flex items-center gap-1.5 text-stone-300">
                    <ShieldCheck className="w-3.5 h-3.5" /> Pay on Inspection
                  </span>
                </div>
              </div>
            </div>

          </div>



        </div>
      </section>

      {/* Meet the Traders Behind the Stalls (Upgraded Student Merchant Showcase) */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-6 md:px-12 relative">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E63B2E]/10 border border-[#E63B2E]/20 text-[#E63B2E] text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <ShieldCheck className="w-4 h-4" /> Student Guild Accountability
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#14213D] tracking-tight font-display">
            Meet the traders behind the stalls
          </h2>
          <p className="text-sm md:text-base text-stone-600 mt-3 font-normal leading-relaxed">
            Tradehive connects you directly to accredited student entrepreneurs with physical racks, test benches, and supply desks on campus. Every item is verified before packaging and delivery.
          </p>
        </div>

        {/* 4-Item Collegiate Trust Pillars */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-12">
          <div className="bg-white border border-[#E5DFC9] p-3.5 rounded-2xl flex items-center gap-3 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#14213D] font-display">Multimeter Tested</p>
              <p className="text-[10px] text-stone-500 font-mono">0 dead battery units</p>
            </div>
          </div>

          <div className="bg-white border border-[#E5DFC9] p-3.5 rounded-2xl flex items-center gap-3 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 border border-amber-200">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#14213D] font-display">Curated Fabric & Fit</p>
              <p className="text-[10px] text-stone-500 font-mono">380gsm heavy fleece</p>
            </div>
          </div>

          <div className="bg-white border border-[#E5DFC9] p-3.5 rounded-2xl flex items-center gap-3 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-red-50 text-red-700 flex items-center justify-center shrink-0 border border-red-200">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#14213D] font-display">100% Discreet Drop</p>
              <p className="text-[10px] text-stone-500 font-mono">Plain sealed packaging</p>
            </div>
          </div>

          <div className="bg-white border border-[#E5DFC9] p-3.5 rounded-2xl flex items-center gap-3 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#14213D] font-display">Check Before Pay</p>
              <p className="text-[10px] text-stone-500 font-mono">Doorstep inspection before pay</p>
            </div>
          </div>
        </div>

        {/* 3 High-Craft Authentic Stall Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TRADER_SIGNBOARDS.map((tb, idx) => (
            <div 
              key={idx}
              className="bg-white border-2 border-[#14213D]/10 hover:border-[#14213D]/25 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative"
            >
              {/* Awning Trim Overhang */}
              <div className="stall-mini-canopy" />

              {/* Stall Workshop Banner Photo */}
              <div className="relative h-48 w-full overflow-hidden bg-stone-900">
                <img 
                  src={tb.headerImage} 
                  alt={tb.stall}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                
                {/* Banner Top Row: Student Matric ID Plate & Physical Rubber Stamp */}
                <div className="absolute top-3 inset-x-3.5 flex items-start justify-between gap-2 z-10">
                  <span className="font-mono text-[10px] font-bold bg-[#14213D]/90 backdrop-blur-xs text-[#FFC400] px-2.5 py-1 rounded-md border border-[#FFC400]/40 shadow-xs tracking-wider">
                    {tb.studentId}
                  </span>
                  
                  {/* Tilted Ink Quality Stamp */}
                  <div className={`rotate-[-4deg] group-hover:rotate-0 transition-transform duration-300 border-2 border-dashed px-2.5 py-1 rounded shadow-md text-center ${tb.stampClass}`}>
                    <span className="block font-mono text-[9px] font-black tracking-widest leading-tight">{tb.stamp}</span>
                    <span className="block font-mono text-[7px] font-bold opacity-90 tracking-wider">{tb.stampSub}</span>
                  </div>
                </div>

                {/* Banner Bottom Row: Live Trader Status */}
                <div className="absolute bottom-3 left-3.5 flex items-center gap-2 z-10">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    {tb.status}
                  </span>
                </div>
              </div>

              {/* Trader Identity & Stall Body */}
              <div className="px-6 pt-0 pb-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Floating Avatar + Star Rating Row */}
                  <div className="flex items-end justify-between -mt-7 mb-3.5 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-[#FAF7F2] border-4 border-white shadow-md flex items-center justify-center text-3xl shrink-0">
                      {tb.avatar}
                    </div>
                    
                    <div className="text-right">
                      <div className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-lg text-xs font-extrabold text-amber-900 shadow-2xs">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span>{tb.rating}</span>
                        <span className="text-[10px] text-amber-700/80 font-normal">({tb.reviewsCount})</span>
                      </div>
                      <p className="text-[10px] font-mono text-stone-500 mt-1">{tb.ordersCount}</p>
                    </div>
                  </div>

                  {/* Stall Name & Student Trader Info */}
                  <div>
                    <h3 className="font-extrabold text-xl text-[#14213D] font-display tracking-tight group-hover:text-[#E63B2E] transition-colors">
                      {tb.stall}
                    </h3>
                    
                    <p className="text-xs font-bold text-[#E63B2E] mt-0.5">
                      {tb.trader} <span className="text-stone-300 font-normal mx-1">•</span> <span className="text-stone-600 font-medium">{tb.dept}</span>
                    </p>

                    <div className="flex items-center gap-1.5 text-[11px] text-stone-600 font-mono mt-2 bg-[#FAF7F2] border border-[#E5DFC9]/80 px-2.5 py-1.5 rounded-xl">
                      <MapPin className="w-3.5 h-3.5 text-[#E63B2E] shrink-0" />
                      <span className="truncate">{tb.location}</span>
                    </div>
                  </div>

                  {/* Specialty Badges */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {tb.specialties.map((spec, sIdx) => (
                      <span 
                        key={sIdx}
                        className="text-[10px] font-medium bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-0.5 rounded-md border border-stone-200/60 transition-colors"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Trader Guarantee Quote Block */}
                  <div className="mt-4 bg-[#FAF7F2] border-l-4 border-[#FFC400] p-3 rounded-r-xl border-y border-r border-[#E5DFC9]/70">
                    <p className="text-xs text-stone-700 italic leading-relaxed">
                      {tb.quote}
                    </p>
                  </div>

                  {/* Interactive Stall Picks (1-Tap Add to Basket) */}
                  <div className="mt-5 pt-4 border-t border-dashed border-stone-200">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[10px] font-mono font-bold tracking-wider text-stone-500 uppercase flex items-center gap-1.5">
                        <Zap className="w-3 h-3 text-[#FFC400] fill-[#FFC400]" /> Fast Stall Picks
                      </span>
                      <span className="text-[10px] text-stone-400 font-mono">1-Tap Order</span>
                    </div>

                    <div className="space-y-2">
                      {tb.topItems.map((item, iIdx) => (
                        <div 
                          key={iIdx}
                          className="flex items-center justify-between p-2 rounded-xl bg-stone-50 hover:bg-amber-50/50 border border-stone-200/80 hover:border-amber-300 transition-all group/item"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 pr-2">
                            <img 
                              src={item.image} 
                              alt={item.title} 
                              className="w-10 h-10 rounded-lg object-cover border border-stone-200 shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#14213D] truncate group-hover/item:text-[#E63B2E] transition-colors">
                                {item.title}
                              </p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-xs font-black text-[#E63B2E] font-mono">{item.price}</span>
                                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white border border-stone-200 text-stone-600 font-bold">
                                  {item.badge}
                                </span>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleAddChit(item)}
                            className={`shrink-0 py-1.5 px-2.5 rounded-lg border transition-all shadow-2xs active:scale-95 cursor-pointer flex items-center gap-1 text-[11px] font-bold ${
                              addedChitTitle === item.title
                                ? 'bg-emerald-500 text-white border-emerald-600 animate-basket-bounce'
                                : 'bg-white hover:bg-[#FFC400] text-[#14213D] border-stone-200 hover:border-[#FFC400]'
                            }`}
                            title="Add to Basket"
                          >
                            {addedChitTitle === item.title ? (
                              <span>✓ Added</span>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5 text-[#E63B2E]" />
                                <span className="hidden sm:inline">Add</span>
                              </>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="pt-5 mt-5 border-t border-stone-100 flex flex-col gap-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`https://wa.me/2348000000000?text=${encodeURIComponent(tb.whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition-all text-center"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Chat Stall</span>
                    </a>

                    <Link
                      href={tb.aisleHref}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#14213D] hover:bg-[#E63B2E] text-white text-xs font-bold transition-all text-center shadow-xs"
                    >
                      <span>Step into Stall</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono font-semibold text-stone-500 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Matriculated Student Merchant</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA Banner: Campus Ordering & Checkout Hub */}
      <section className="relative bg-gradient-to-br from-[#B71C1C] via-[#E63B2E] to-[#8C140E] text-white pt-20 pb-20 md:pt-24 md:pb-28 overflow-hidden border-t-4 border-[#14213D] shadow-2xl">
        
        {/* Scallop awning trim at top */}
        <div className="scallop-top" aria-hidden="true" />

        {/* Festoon String Lights Shimmering along Top */}
        <div className="absolute top-2 inset-x-0 flex justify-around pointer-events-none z-10 px-4">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-0.5 h-3 bg-amber-950/40" />
              <div className={`w-2.5 h-2.5 rounded-full bg-[#FFC400] shadow-[0_0_8px_#FFC400] ${i % 2 === 0 ? 'animate-string-lights' : 'animate-string-lights-alt'}`} />
            </div>
          ))}
        </div>

        {/* Subtle Background Halftone Dots & Atmospheric Vignette */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#FFC400]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-black/40 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Compelling Ordering Action Station */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Ordering Badge Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-xs font-mono font-bold text-white shadow-inner">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[#FFC400]">CAMPUS MARKET</span>
                <span className="text-white/40">•</span>
                <span className="text-emerald-300">Direct Hostel Doorstep Delivery</span>
              </div>

              {/* Punchy Headline */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.05] font-display">
                Need school gear or toiletries <span className="text-[#FFC400] underline decoration-wavy decoration-[#FFC400]/40">right now?</span>
              </h2>

              <p className="text-white/90 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                Skip the hassle of walking stall to stall across campus. Add your essentials to your basket, review your order summary, and check out securely. We deliver directly to your hostel block doorway.
              </p>

              {/* Hostels Covered Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                <div className="bg-white/10 backdrop-blur-sm border border-white/15 p-2.5 rounded-xl hover:bg-white/15 transition-all">
                  <span className="block text-[10px] font-mono text-white/70">Luke Hall</span>
                  <span className="font-bold text-sm text-[#FFC400] font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Male Wing
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/15 p-2.5 rounded-xl hover:bg-white/15 transition-all">
                  <span className="block text-[10px] font-mono text-white/70">Female Halls</span>
                  <span className="font-bold text-sm text-[#FFC400] font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Female Wing
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/15 p-2.5 rounded-xl hover:bg-white/15 transition-all">
                  <span className="block text-[10px] font-mono text-white/70">John & Mark</span>
                  <span className="font-bold text-sm text-[#FFC400] font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Male Wing
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/15 p-2.5 rounded-xl hover:bg-white/15 transition-all">
                  <span className="block text-[10px] font-mono text-white/70">Delivery Fee</span>
                  <span className="font-bold text-sm text-white font-mono">
                    Flat ₦350
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <Link href="/order" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-[#FFC400] hover:bg-[#DDA500] text-[#14213D] font-extrabold text-sm px-8 py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 animate-shine cursor-pointer active:scale-95 transition-all">
                    <ShoppingBag className="w-4 h-4 fill-[#14213D]" />
                    <span>Start Ordering Now ⚡</span>
                  </Button>
                </Link>

                <Link href="/checkout" className="w-full sm:w-auto">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto bg-white/15 hover:bg-white/25 text-white border border-white/30 font-bold text-sm px-7 py-4 rounded-2xl backdrop-blur-sm transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95">
                    <span>View Basket & Order Summary 🛒</span>
                  </Button>
                </Link>
              </div>

              {/* WhatsApp Customer Hotline */}
              <div className="pt-1 flex items-center gap-2 text-xs text-white/80">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Have questions about an item? </span>
                <a 
                  href="https://wa.me/2348000000000?text=Hi%20Tradehive%20Support!%20I%20have%20an%20order%20question." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-bold text-white underline hover:text-[#FFC400] transition-colors"
                >
                  Chat with Tradehive on WhatsApp &rarr;
                </a>
              </div>

            </div>

            {/* Right Column: Physical Order Slip (Tilted & Floating) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md bg-white text-[#14213D] rounded-2xl sawtooth-chit p-6 pb-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)] border border-[#E5DFC9] relative animate-float transform rotate-1 hover:rotate-0 transition-transform duration-300">
                
                {/* Top Ticket Header */}
                <div className="flex items-center justify-between pb-3 border-b-2 border-dashed border-stone-200">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#E63B2E] text-white flex items-center justify-center font-bold text-xs font-display">
                      TH
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-[#14213D] font-display">Tradehive Order Slip</h4>
                      <p className="text-[10px] text-stone-500 font-mono">Slip #TH-ORD-8842</p>
                    </div>
                  </div>

                  <span className="hex-shape bg-[#0F8B4C] text-white text-[9px] font-bold px-2 py-0.5 tracking-wider font-mono">
                    READY TO ORDER
                  </span>
                </div>

                {/* Simulated Order Details */}
                <div className="py-4 space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between text-stone-600">
                    <span className="text-[11px]">Campus Stalls:</span>
                    <span className="font-bold text-[#14213D] font-sans">Verified Student Merchants</span>
                  </div>

                  <div className="flex items-center justify-between text-stone-600">
                    <span className="text-[11px]">Delivery Location:</span>
                    <span className="font-bold text-[#E63B2E] font-sans">Your Hostel Block Door</span>
                  </div>

                  <div className="flex items-center justify-between text-stone-600">
                    <span className="text-[11px]">Quality Check:</span>
                    <span className="font-bold text-emerald-700">✓ Bench Tested & Inspected</span>
                  </div>

                  <div className="flex items-center justify-between text-stone-600">
                    <span className="text-[11px]">Payment Method:</span>
                    <span className="font-bold text-[#14213D] font-sans">Pay on Inspection</span>
                  </div>

                  <div className="pt-2 border-t border-dashed border-stone-200 flex items-center justify-between text-sm">
                    <span className="font-bold font-sans">Flat Delivery Fee:</span>
                    <span className="font-extrabold text-[#E63B2E] text-base">₦350</span>
                  </div>
                </div>

                {/* Inspection Guarantee Stamp */}
                <div className="mt-2 p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 text-[11px] flex items-center gap-2 font-sans font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Inspect items physically at your hall before paying. 100% risk-free.</span>
                </div>

                {/* 1-Tap Action */}
                <div className="mt-4">
                  <Link href="/checkout" className="block">
                    <button
                      type="button"
                      className="w-full bg-[#14213D] hover:bg-[#E63B2E] text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 font-sans"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#FFC400]" />
                      <span>Proceed to Order Summary & Checkout &rarr;</span>
                    </button>
                  </Link>
                </div>

                {/* Bottom Barcode Decorative Element */}
                <div className="pt-3 flex flex-col items-center opacity-40 select-none">
                  <div className="text-[8px] font-mono tracking-[0.25em]">||| | |||| | ||| || ||| |||| |</div>
                  <span className="text-[8px] font-mono tracking-widest mt-0.5">CAMPUS-ORDER-VERIFIED</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Toast Notification when Chit Added */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-[#14213D] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 border-2 border-[#FFC400] animate-pop-in">
          <span className="text-sm font-mono text-[#FFC400]">✓</span>
          <span className="text-xs font-semibold">{toastMessage}</span>
          <Link href="/checkout" className="text-xs font-bold text-[#FFC400] underline ml-2">
            View Basket &rarr;
          </Link>
        </div>
      )}

    </div>
  );
}
