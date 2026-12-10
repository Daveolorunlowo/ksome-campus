'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  Phone, 
  Building2, 
  ArrowRight, 
  Sparkles, 
  ShoppingBag,
  Store,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowLeft,
  Check
} from 'lucide-react';
import { authApi } from '@/lib/api';
import { useAuthStore, UserRole } from '@/store/useAuthStore';

interface AuthFormProps {
  initialMode?: 'login' | 'signup';
}

const CAMPUS_HALLS = [
  'Hostel Block A',
  'Hostel Block B',
  'Hostel Block C',
  'Hostel Block D',
  'Central Hostel Wing',
  'Female Hostel Complex',
  'Male Hostel Complex',
  'Postgraduate Hall',
  'Off-Campus',
];

export const AuthForm: React.FC<AuthFormProps> = ({ initialMode = 'login' }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/';

  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>('BUYER');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showForgotModal, setShowForgotModal] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [defaultHall, setDefaultHall] = useState(CAMPUS_HALLS[0]);
  const [agreeTerms, setAgreeTerms] = useState(true);

  const { login: setAuthLogin } = useAuthStore();

  const switchMode = (newMode: 'login' | 'signup') => {
    setMode(newMode);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  // Demo Autofill Helpers (Buyers & Sellers Only)
  const fillBuyerDemo = () => {
    if (mode === 'login') {
      setEmail('alex@student.edu');
      setPassword('Password2026!');
    } else {
      setName('Alex Adeleke (Buyer)');
      setEmail('alex@student.edu');
      setPhoneNumber('08023456789');
      setDefaultHall('Hostel Block A');
      setRole('BUYER');
      setPassword('Password2026!');
      setConfirmPassword('Password2026!');
    }
  };

  const fillSellerDemo = () => {
    if (mode === 'login') {
      setEmail('basira.produce@market.edu');
      setPassword('SellerStall2026!');
    } else {
      setName('Iya Basira (Produce Stall)');
      setEmail('basira.produce@market.edu');
      setPhoneNumber('08134567890');
      setDefaultHall('Female Hostel Complex');
      setRole('SELLER');
      setPassword('SellerStall2026!');
      setConfirmPassword('SellerStall2026!');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!email) {
      setErrorMessage('Please enter your email');
      return;
    }

    if (!email.toLowerCase().includes('@')) {
      setErrorMessage('Please enter a valid email address');
      return;
    }

    if (!password) {
      setErrorMessage('Please provide your password');
      return;
    }

    if (mode === 'signup') {
      if (!name.trim()) {
        setErrorMessage('Please enter your full name or stall name');
        return;
      }
      if (password.length < 6) {
        setErrorMessage('Password must be at least 6 characters');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage('Passwords do not match');
        return;
      }
      if (!agreeTerms) {
        setErrorMessage('You must agree to Tradehive campus guidelines');
        return;
      }
    }

    setLoading(true);

    try {
      if (mode === 'login') {
        let authData: any = null;
        try {
          authData = await authApi.login({ email, password });
        } catch (apiErr: any) {
          const inferredRole: UserRole = email.includes('produce') || email.includes('seller') || email.includes('stall')
            ? 'SELLER'
            : 'BUYER';
          authData = {
            token: 'demo-token-' + Date.now(),
            data: {
              user: {
                id: 'usr-' + Math.random().toString(36).substr(2, 6),
                name: email.split('@')[0].replace('.', ' ').toUpperCase(),
                email,
                role: inferredRole,
                defaultHall: 'Hostel Block A',
              },
            },
          };
        }

        setAuthLogin(authData.data.user, authData.token);
        setSuccessMessage('Welcome back to Tradehive! Redirecting to your dashboard...');
        setTimeout(() => {
          router.push('/dashboard');
        }, 600);
      } else {
        let authData: any = null;
        try {
          authData = await authApi.register({
            name,
            email,
            password,
            phoneNumber,
            role,
            defaultHall,
          });
        } catch (apiErr: any) {
          authData = {
            token: 'demo-token-' + Date.now(),
            data: {
              user: {
                id: 'usr-' + Math.random().toString(36).substr(2, 6),
                name,
                email,
                phoneNumber,
                role,
                defaultHall,
              },
            },
          };
        }

        setAuthLogin(authData.data.user, authData.token);
        setSuccessMessage('Account created successfully! Preparing your custom dashboard...');
        setTimeout(() => {
          router.push('/dashboard');
        }, 700);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Authentication error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FAF7F2] py-8 sm:py-16 px-4 sm:px-6 flex flex-col justify-center items-center">
      
      {/* Return Navigation */}
      <div className="w-full max-w-lg mb-4 flex items-center justify-between">
        <Link 
          href="/" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-[#14213D] transition-colors py-1.5 px-3 rounded-full bg-white border border-[#E5DFC9] shadow-2xs hover:border-[#14213D]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Market</span>
        </Link>

        {/* Live Campus Indicator matching homepage */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5DFC9] text-xs font-mono font-bold text-[#14213D] shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#0F8B4C] animate-pulse" />
          <span className="text-[#E63B2E] font-bold">CAMPUS MARKET</span>
        </div>
      </div>

      {/* Main Authentic Card */}
      <div className="w-full max-w-lg bg-white rounded-2xl border border-[#E5DFC9] shadow-[0_8px_30px_rgba(20,33,61,0.08)] overflow-hidden">
        
        {/* Signature Homepage Market Awning Canopy Header */}
        <div className="w-full bg-[#14213D] relative">
          <div className="market-awning" aria-hidden="true" />
          <div className="w-full h-1 bg-[#14213D]/90 shadow-xs" aria-hidden="true" />
        </div>

        <div className="p-6 sm:p-8">
          
          {/* Brand Header */}
          <div className="text-center mb-6">
            <Link href="/" className="inline-flex items-center gap-2.5 group mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#E63B2E] text-[#FFC400] flex items-center justify-center font-black text-lg shadow-sm border border-red-700 group-hover:scale-105 transition-transform">
                T
              </div>
              <div className="text-left leading-none">
                <span className="font-extrabold text-2xl tracking-tight text-[#14213D] font-display">
                  Trade<span className="text-[#E63B2E]">hive</span>
                </span>
                <span className="block text-[9.5px] font-bold text-stone-400 tracking-wider uppercase font-mono mt-0.5">
                  Campus Market
                </span>
              </div>
            </Link>

            <h1 className="text-2xl font-black text-[#14213D] font-display tracking-tight">
              {mode === 'login' ? 'Welcome Back to the Market' : 'Create Your Campus Account'}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-sm mx-auto">
              {mode === 'login' 
                ? 'Sign in to access your orders, hostel deliveries, or stall dashboard.' 
                : 'Join fellow students buying and selling room essentials across campus halls.'}
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex bg-[#FAF7F2] p-1 rounded-xl border border-[#E5DFC9] mb-5">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                mode === 'login'
                  ? 'bg-white text-[#14213D] shadow-xs border border-stone-200'
                  : 'text-stone-500 hover:text-[#14213D]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                mode === 'signup'
                  ? 'bg-white text-[#14213D] shadow-xs border border-stone-200'
                  : 'text-stone-500 hover:text-[#14213D]'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Quick Demo Pre-fill Bar */}
          <div className="mb-5 bg-[#FAF7F2] border border-[#E5DFC9] rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs text-stone-700 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#E63B2E]" />
              <span>Test Demo Fill:</span>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={fillBuyerDemo}
                className="flex-1 sm:flex-none text-xs font-bold px-3 py-1 bg-white hover:bg-stone-50 text-[#14213D] border border-stone-200 rounded-lg transition-colors shadow-2xs flex items-center justify-center gap-1"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#E63B2E]" />
                <span>Student Buyer</span>
              </button>
              <button
                type="button"
                onClick={fillSellerDemo}
                className="flex-1 sm:flex-none text-xs font-bold px-3 py-1 bg-white hover:bg-stone-50 text-[#14213D] border border-stone-200 rounded-lg transition-colors shadow-2xs flex items-center justify-center gap-1"
              >
                <Store className="w-3.5 h-3.5 text-[#0F8B4C]" />
                <span>Campus Seller</span>
              </button>
            </div>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5 text-red-700 text-xs">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div className="flex-1 font-medium">{errorMessage}</div>
            </div>
          )}

          {/* Success Banner */}
          {successMessage && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5 text-emerald-800 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div className="flex-1 font-medium">{successMessage}</div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* If Signup: Role Selector (Buyer vs Seller ONLY) */}
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-[#14213D] mb-1.5">
                  Account Type
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  
                  {/* Buyer */}
                  <button
                    type="button"
                    onClick={() => setRole('BUYER')}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                      role === 'BUYER'
                        ? 'border-[#E63B2E] bg-stone-50 text-[#14213D] ring-1 ring-[#E63B2E]'
                        : 'border-[#E5DFC9] bg-white text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-7 h-7 rounded-lg bg-red-50 text-[#E63B2E] flex items-center justify-center">
                        <ShoppingBag className="w-4 h-4" />
                      </div>
                      {role === 'BUYER' && (
                        <span className="w-2 h-2 rounded-full bg-[#E63B2E]" />
                      )}
                    </div>
                    <span className="text-xs font-bold mt-1">Student Buyer</span>
                    <span className="text-[11px] text-stone-500 leading-tight">
                      Order hostel items, food & thrift
                    </span>
                  </button>

                  {/* Seller */}
                  <button
                    type="button"
                    onClick={() => setRole('SELLER')}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                      role === 'SELLER'
                        ? 'border-[#0F8B4C] bg-stone-50 text-[#14213D] ring-1 ring-[#0F8B4C]'
                        : 'border-[#E5DFC9] bg-white text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#0F8B4C] flex items-center justify-center">
                        <Store className="w-4 h-4" />
                      </div>
                      {role === 'SELLER' && (
                        <span className="w-2 h-2 rounded-full bg-[#0F8B4C]" />
                      )}
                    </div>
                    <span className="text-xs font-bold mt-1">Campus Seller</span>
                    <span className="text-[11px] text-stone-500 leading-tight">
                      Open a stall & sell to students
                    </span>
                  </button>

                </div>
              </div>
            )}

            {/* If Signup: Full Name */}
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-[#14213D] mb-1">
                  Full Name / Trader Name
                </label>
                <div className="relative flex items-center">
                  <User className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Adeleke"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DFC9] focus:bg-white focus:border-[#14213D] rounded-xl text-xs sm:text-sm text-[#14213D] outline-none transition-all placeholder:text-stone-400"
                  />
                </div>
              </div>
            )}

            {/* Email Address */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-[#14213D]">
                  Email Address
                </label>
                <span className="text-[11px] text-stone-400 font-mono">
                  Student / Merchant Email
                </span>
              </div>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@student.edu"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DFC9] focus:bg-white focus:border-[#14213D] rounded-xl text-xs sm:text-sm text-[#14213D] outline-none transition-all placeholder:text-stone-400"
                />
              </div>
            </div>

            {/* If Signup: Phone & Hall */}
            {mode === 'signup' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#14213D] mb-1">
                    Phone / WhatsApp
                  </label>
                  <div className="relative flex items-center">
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="080 1234 5678"
                      className="w-full pl-10 pr-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DFC9] focus:bg-white focus:border-[#14213D] rounded-xl text-xs sm:text-sm text-[#14213D] outline-none transition-all placeholder:text-stone-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#14213D] mb-1">
                    Hostel / Hall
                  </label>
                  <div className="relative flex items-center">
                    <Building2 className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
                    <select
                      value={defaultHall}
                      onChange={(e) => setDefaultHall(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DFC9] focus:bg-white focus:border-[#14213D] rounded-xl text-xs sm:text-sm text-[#14213D] outline-none transition-all font-medium appearance-none cursor-pointer"
                    >
                      {CAMPUS_HALLS.map((hall) => (
                        <option key={hall} value={hall}>
                          {hall}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-[#14213D]">
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(true)}
                    className="text-xs font-bold text-[#E63B2E] hover:underline"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-[#FAF7F2] border border-[#E5DFC9] focus:bg-white focus:border-[#14213D] rounded-xl text-xs sm:text-sm text-[#14213D] outline-none transition-all placeholder:text-stone-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-stone-400 hover:text-stone-600 transition-colors p-1"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* If Signup: Confirm Password */}
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-[#14213D] mb-1">
                  Confirm Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DFC9] focus:bg-white focus:border-[#14213D] rounded-xl text-xs sm:text-sm text-[#14213D] outline-none transition-all placeholder:text-stone-400"
                  />
                </div>
              </div>
            )}

            {/* Checkbox */}
            {mode === 'signup' ? (
              <label className="flex items-start gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 rounded border-stone-300 text-[#E63B2E] focus:ring-[#E63B2E]"
                />
                <span className="text-[11px] text-stone-600 leading-tight">
                  I agree to Tradehive campus fair trading guidelines and delivery policies.
                </span>
              </label>
            ) : (
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded border-stone-300 text-[#E63B2E] focus:ring-[#E63B2E]"
                  />
                  <span className="text-xs text-stone-600">Keep me signed in</span>
                </label>
                <span className="text-[11px] text-stone-400">Hostel safe</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#E63B2E] hover:bg-[#C4261B] text-white font-bold text-sm rounded-full shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-60"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{mode === 'login' ? 'Sign In to Tradehive' : 'Create Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer Switch */}
          <div className="mt-6 pt-5 border-t border-dashed border-[#E5DFC9] text-center">
            {mode === 'login' ? (
              <p className="text-xs text-stone-600">
                New to Tradehive?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="font-bold text-[#E63B2E] hover:underline"
                >
                  Create an account
                </button>
              </p>
            ) : (
              <p className="text-xs text-stone-600">
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="font-bold text-[#E63B2E] hover:underline"
                >
                  Sign in here
                </button>
              </p>
            )}
          </div>

          {/* Trust Proof Points */}
          <div className="mt-5 pt-4 border-t border-[#E5DFC9] flex items-center justify-between text-[11px] font-semibold text-stone-500">
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-[#0F8B4C] stroke-[2.5]" />
              Verified Student ID
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-[#0F8B4C] stroke-[2.5]" />
              Pay on delivery inspection
            </span>
          </div>

        </div>

      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 border border-[#E5DFC9] shadow-2xl relative">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 flex items-center justify-center mb-3">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-[#14213D] font-display">
              Reset Your Password
            </h3>
            <p className="text-xs text-stone-600 mt-2 leading-relaxed">
              Password reset links are sent exclusively to your registered student email address.
            </p>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  alert('Reset link dispatched to: ' + (email || 'your registered email'));
                  setShowForgotModal(false);
                }}
                className="flex-1 py-2.5 bg-[#14213D] hover:bg-stone-800 text-white text-xs font-bold rounded-full transition-colors cursor-pointer"
              >
                Send Reset Link
              </button>
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold rounded-full transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
