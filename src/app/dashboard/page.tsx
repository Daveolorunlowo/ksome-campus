'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Clock3,
  MapPin,
  Package,
  Settings,
  ShoppingBag,
  UserRound,
} from 'lucide-react';
import { useAccountPreferences } from '@/lib/accountPreferences';
import { ApiError, ApiUser, authApi, ordersApi, ApiOrder } from '@/lib/api';
import { UserProfile, useAuthStore } from '@/store/useAuthStore';

const activeStatuses = new Set(['PENDING', 'ACCEPTED', 'IN_TRANSIT']);
const completedStatuses = new Set(['DELIVERED', 'COMPLETED']);

const formatMoney = (value: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(value);

const normalizeUser = (apiUser: ApiUser): UserProfile => ({
  ...apiUser,
  role: apiUser.role === 'SELLER' || apiUser.role === 'RUNNER' ? 'SELLER' : 'BUYER',
});

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, hasHydrated, logout, updateUser } = useAuthStore();
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const preferences = useAccountPreferences();
  const userId = user?.id;

  useEffect(() => {
    if (!hasHydrated) return;
    if (!isAuthenticated || !userId) {
      router.replace('/login?redirect=%2Fdashboard');
      return;
    }

    let active = true;
    const loadAccount = async () => {
      setLoading(true);
      setError('');
      const [profileResult, historyResult] = await Promise.allSettled([
        authApi.me(),
        ordersApi.getMyHistory(),
      ]);
      if (!active) return;

      if (profileResult.status === 'fulfilled') {
        updateUser(normalizeUser(profileResult.value.data.user));
      } else if (profileResult.reason instanceof ApiError && profileResult.reason.status === 401) {
        logout();
        router.replace('/login?redirect=%2Fdashboard');
        return;
      } else {
        setError(profileResult.reason instanceof Error
          ? profileResult.reason.message
          : 'Unable to load your account details.');
      }

      if (historyResult.status === 'fulfilled') {
        setOrders(historyResult.value.data.orders || []);
      } else if (historyResult.reason instanceof ApiError && historyResult.reason.status === 401) {
        logout();
        router.replace('/login?redirect=%2Fdashboard');
        return;
      } else {
        setError(historyResult.reason instanceof Error
          ? historyResult.reason.message
          : 'Unable to load your order history.');
      }

      setLoading(false);
    };

    void loadAccount();
    return () => {
      active = false;
    };
  }, [hasHydrated, isAuthenticated, userId, logout, router, updateUser]);

  const orderStats = useMemo(() => ({
    total: orders.length,
    active: orders.filter((order) => activeStatuses.has(order.status)).length,
    completed: orders.filter((order) => completedStatuses.has(order.status)).length,
    spend: orders
      .filter((order) => completedStatuses.has(order.status))
      .reduce((total, order) => total + order.estimatedCost + order.deliveryFee, 0),
  }), [orders]);

  if (!hasHydrated || !user || !isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-[#FAF7F2] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E63B2E]">Your Tradehive account</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-[#14213D] sm:text-4xl">
              Welcome, {user.name.split(' ')[0]}
            </h1>
            <p className="mt-2 text-sm text-stone-600">Your profile, orders, and account activity in one place.</p>
          </div>
          <Link
            href="/settings"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5DFC9] bg-white px-4 py-3 text-sm font-bold text-[#14213D] shadow-sm transition hover:border-[#14213D]"
          >
            <Settings className="h-4 w-4" />
            Account settings
          </Link>
        </div>

        {error && (
          <div role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        <section className={`grid gap-4 md:grid-cols-2 ${preferences.showOrderSpend ? 'xl:grid-cols-4' : 'xl:grid-cols-3'}`} aria-label="Account overview">
          <StatCard compact={preferences.compactDashboard} label="Total orders" value={loading ? '—' : String(orderStats.total)} icon={<Package />} />
          <StatCard compact={preferences.compactDashboard} label="In progress" value={loading ? '—' : String(orderStats.active)} icon={<Clock3 />} />
          <StatCard compact={preferences.compactDashboard} label="Completed" value={loading ? '—' : String(orderStats.completed)} icon={<ShoppingBag />} />
          {preferences.showOrderSpend && (
            <StatCard compact={preferences.compactDashboard} label="Completed spend" value={loading ? '—' : formatMoney(orderStats.spend)} icon={<ArrowRight />} />
          )}
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
          <section className="rounded-2xl border border-[#E5DFC9] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-[#14213D]">Recent orders</h2>
                <p className="mt-1 text-xs text-stone-500">The latest activity on your account.</p>
              </div>
              <Link href="/history" className="text-xs font-bold text-[#E63B2E] hover:underline">Order history</Link>
            </div>

            {loading ? (
              <p className="py-10 text-center text-sm text-stone-500">Loading your orders…</p>
            ) : orders.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#E5DFC9] bg-[#FAF7F2] px-5 py-10 text-center">
                <ShoppingBag className="mx-auto h-8 w-8 text-stone-400" />
                <p className="mt-3 font-bold text-[#14213D]">No orders yet</p>
                <p className="mt-1 text-sm text-stone-500">Your orders will appear here once you place one.</p>
                <Link href="/#stalls" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#E63B2E]">
                  Browse the market <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {orders.slice(0, 5).map((order) => (
                  <Link
                    key={order.id}
                    href={`/orders/${order.id}`}
                    className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#14213D]">{order.orderDetails}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-500">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{order.deliveryLandmark}</span>
                      </p>
                      <p className="mt-1 text-[11px] text-stone-400">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-extrabold text-[#14213D]">
                        {formatMoney(order.estimatedCost + order.deliveryFee)}
                      </p>
                      <span className="mt-1 inline-block rounded-full bg-[#FAF7F2] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-stone-600">
                        {order.status.replaceAll('_', ' ')}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-[#E5DFC9] bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14213D] text-lg font-black text-[#FFC400]">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-extrabold text-[#14213D]">{user.name}</h2>
                  <p className="truncate text-xs text-stone-500">{user.email}</p>
                </div>
              </div>
              <div className="mt-5 space-y-3 border-t border-stone-100 pt-4 text-sm">
                <ProfileLine icon={<UserRound />} label="Account type" value={user.role === 'SELLER' ? 'Campus seller' : 'Student buyer'} />
                <ProfileLine icon={<MapPin />} label="Default location" value={user.defaultHall || 'Not set'} />
              </div>
              <Link
                href="/settings"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#14213D] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#24375d]"
              >
                Edit account details <ArrowRight className="h-4 w-4" />
              </Link>
            </section>

            <section className="rounded-2xl bg-[#14213D] p-5 text-white shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFC400]">Quick actions</p>
              <div className="mt-4 grid gap-2">
                <QuickLink href="/order" label="Place a custom order" />
                <QuickLink href="/#stalls" label="Explore campus stalls" />
                <QuickLink href="/settings" label="Manage account settings" />
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, compact }: { label: string; value: string; icon: React.ReactNode; compact: boolean }) {
  return (
    <div className={`rounded-2xl border border-[#E5DFC9] bg-white shadow-sm ${compact ? 'p-4' : 'p-5'}`}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-stone-500">{label}</p>
        <span className="text-[#E63B2E]">{icon}</span>
      </div>
      <p className="mt-3 text-2xl font-black text-[#14213D]">{value}</p>
    </div>
  );
}

function ProfileLine({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="text-stone-400">{icon}</span>
      <span className="text-stone-500">{label}</span>
      <span className="ml-auto max-w-[55%] truncate text-right font-semibold text-[#14213D]">{value}</span>
    </div>
  );
}

function QuickLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-3 text-sm font-semibold transition hover:bg-white/15">
      {label}<ArrowRight className="h-4 w-4 text-[#FFC400]" />
    </Link>
  );
}

