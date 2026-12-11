'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Save,
  ShieldCheck,
  Trash2,
  UserRound,
} from 'lucide-react';
import {
  AccountPreferences,
  saveAccountPreferences,
  useAccountPreferences,
} from '@/lib/accountPreferences';
import { ApiError, ApiUser, authApi } from '@/lib/api';
import { useAuthStore, UserProfile } from '@/store/useAuthStore';

const normalizeUser = (apiUser: ApiUser): UserProfile => ({
  ...apiUser,
  role: apiUser.role === 'SELLER' || apiUser.role === 'RUNNER' ? 'SELLER' : 'BUYER',
});

const fieldClass = 'mt-1.5 w-full rounded-xl border border-[#E5DFC9] bg-[#FAF7F2] px-3.5 py-3 text-sm text-[#14213D] outline-none transition focus:border-[#14213D] focus:bg-white';

export default function SettingsPage() {
  const router = useRouter();
  const { user, isAuthenticated, hasHydrated, logout, updateUser } = useAuthStore();
  const [profile, setProfile] = useState({ name: '', email: '', phoneNumber: '', defaultHall: '' });
  const preferences = useAccountPreferences();
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const userId = user?.id;
  const hasBeenAuthenticated = useRef(false);

  useEffect(() => {
    if (!hasHydrated) return;
    if (!isAuthenticated || !userId) {
      if (!hasBeenAuthenticated.current) {
        router.replace('/login?redirect=%2Fsettings');
      }
      return;
    }
    hasBeenAuthenticated.current = true;

    let active = true;
    authApi.me()
      .then(({ data }) => {
        if (!active) return;
        const freshUser = normalizeUser(data.user);
        updateUser(freshUser);
        setProfile({
          name: freshUser.name,
          email: freshUser.email,
          phoneNumber: freshUser.phoneNumber || '',
          defaultHall: freshUser.defaultHall || '',
        });
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        if (requestError instanceof ApiError && requestError.status === 401) {
          logout();
          router.replace('/login?redirect=%2Fsettings');
          return;
        }
        setError(requestError instanceof Error ? requestError.message : 'Unable to load your profile.');
      })
      .finally(() => {
        if (active) setLoadingProfile(false);
      });

    return () => {
      active = false;
    };
  }, [hasHydrated, isAuthenticated, userId, logout, router, updateUser]);

  if (!hasHydrated || !user || !isAuthenticated) return null;

  const updatePreference = (key: keyof AccountPreferences, value: boolean) => {
    const updated = { ...preferences, [key]: value };
    try {
      saveAccountPreferences(updated);
      setMessage('Dashboard preference saved on this browser.');
      setError('');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save this preference.');
    }
  };

  const handleProfileSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingProfile(true);
    setMessage('');
    setError('');
    try {
      const { data } = await authApi.updateProfile(profile);
      const updatedUser = normalizeUser(data.user);
      updateUser(updatedUser);
      setProfile({
        name: updatedUser.name,
        email: updatedUser.email,
        phoneNumber: updatedUser.phoneNumber || '',
        defaultHall: updatedUser.defaultHall || '',
      });
      setMessage('Your account details have been updated.');
    } catch (saveError) {
      if (saveError instanceof ApiError && saveError.status === 401) {
        logout();
        router.replace('/login?redirect=%2Fsettings');
        return;
      }
      setError(saveError instanceof Error ? saveError.message : 'Could not save your account details.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');
    setError('');
    if (newPassword.length < 8) {
      setError('Your new password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setError('The new passwords do not match.');
      return;
    }

    setSavingPassword(true);
    try {
      await authApi.changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      setMessage('Your password has been changed.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not change your password.');
    } finally {
      setSavingPassword(false);
    }
  };

  const handleDeleteAccount = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');
    setError('');
    if (deleteConfirmation !== 'DELETE') {
      setError('Type DELETE exactly to confirm account deletion.');
      return;
    }

    setDeletingAccount(true);
    try {
      await authApi.deleteAccount({
        currentPassword: deletePassword,
        confirmation: 'DELETE',
      });
      logout();
      router.replace('/');
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Could not delete your account.');
      setDeletingAccount(false);
    }
  };

  const signOut = () => {
    logout();
    router.replace('/');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-[#14213D]">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to dashboard
            </Link>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-[#14213D] sm:text-4xl">Account settings</h1>
            <p className="mt-1 text-sm text-stone-600">Manage your profile, security, and dashboard layout.</p>
          </div>
          <button type="button" onClick={signOut} className="inline-flex items-center gap-2 rounded-xl border border-[#E5DFC9] bg-white px-4 py-2.5 text-sm font-bold text-[#14213D] hover:border-[#14213D]">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>

        {(message || error) && (
          <div
            role={error ? 'alert' : 'status'}
            className={`mb-5 rounded-xl border px-4 py-3 text-sm ${error ? 'border-red-200 bg-red-50 text-red-800' : 'border-emerald-200 bg-emerald-50 text-emerald-800'}`}
          >
            {error || message}
          </div>
        )}

        <div className="space-y-6">
          <section className="rounded-2xl border border-[#E5DFC9] bg-white p-5 shadow-sm sm:p-7">
            <SectionHeading icon={<UserRound />} title="Personal details" description="Update the details associated with your account." />
            <form onSubmit={handleProfileSave} className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold text-[#14213D]">
                Name
                <input required autoComplete="name" className={fieldClass} value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} />
              </label>
              <label className="text-xs font-bold text-[#14213D]">
                Email address
                <input required type="email" autoComplete="email" className={fieldClass} value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} />
              </label>
              <label className="text-xs font-bold text-[#14213D]">
                Phone number
                <input type="tel" autoComplete="tel" className={fieldClass} value={profile.phoneNumber} onChange={(event) => setProfile({ ...profile, phoneNumber: event.target.value })} />
              </label>
              <label className="text-xs font-bold text-[#14213D]">
                Default campus location
                <input className={fieldClass} value={profile.defaultHall} onChange={(event) => setProfile({ ...profile, defaultHall: event.target.value })} placeholder="e.g. Hostel Block A" />
              </label>
              <div className="flex items-center justify-between gap-3 sm:col-span-2">
                <span className="text-xs text-stone-500">{loadingProfile ? 'Refreshing account details…' : `Account type: ${user.role === 'SELLER' ? 'Campus seller' : 'Student buyer'}`}</span>
                <button type="submit" disabled={savingProfile || loadingProfile} className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#24375d] disabled:opacity-60">
                  <Save className="h-4 w-4" /> {savingProfile ? 'Saving…' : 'Save details'}
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-2xl border border-[#E5DFC9] bg-white p-5 shadow-sm sm:p-7">
            <SectionHeading icon={<LayoutDashboard />} title="Dashboard layout" description="Choose which account overview details you want to see. These preferences are saved in this browser." />
            <div className="mt-5 divide-y divide-stone-100">
              <PreferenceRow
                title="Compact overview cards"
                description="Use a tighter layout for the account statistics."
                checked={preferences.compactDashboard}
                onChange={(checked) => updatePreference('compactDashboard', checked)}
              />
              <PreferenceRow
                title="Show order spending"
                description="Include spend from completed orders in the overview."
                checked={preferences.showOrderSpend}
                onChange={(checked) => updatePreference('showOrderSpend', checked)}
              />
            </div>
          </section>

          <section className="rounded-2xl border border-[#E5DFC9] bg-white p-5 shadow-sm sm:p-7">
            <SectionHeading icon={<LockKeyhole />} title="Password and security" description="Change your password using your current password for verification." />
            <form onSubmit={handlePasswordChange} className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold text-[#14213D] sm:col-span-2">
                Current password
                <div className="relative">
                  <input required type={showPassword ? 'text' : 'password'} autoComplete="current-password" className={`${fieldClass} pr-12`} value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} />
                  <button type="button" aria-label={showPassword ? 'Hide passwords' : 'Show passwords'} onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>
              <label className="text-xs font-bold text-[#14213D]">
                New password
                <input required minLength={8} type={showPassword ? 'text' : 'password'} autoComplete="new-password" className={fieldClass} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
              </label>
              <label className="text-xs font-bold text-[#14213D]">
                Confirm new password
                <input required minLength={8} type={showPassword ? 'text' : 'password'} autoComplete="new-password" className={fieldClass} value={confirmNewPassword} onChange={(event) => setConfirmNewPassword(event.target.value)} />
              </label>
              <div className="sm:col-span-2">
                <button type="submit" disabled={savingPassword} className="rounded-xl border border-[#14213D] px-4 py-3 text-sm font-bold text-[#14213D] transition hover:bg-[#14213D] hover:text-white disabled:opacity-60">
                  {savingPassword ? 'Updating…' : 'Change password'}
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-7">
            <SectionHeading icon={<ShieldCheck />} title="Account and privacy" description="Deleting your account anonymizes your profile and disables sign-in. Existing order records are retained." />
            <button type="button" onClick={() => setShowDeleteDialog(true)} className="mt-5 inline-flex items-center gap-2 rounded-xl border border-red-300 px-4 py-3 text-sm font-bold text-red-700 transition hover:bg-red-50">
              <Trash2 className="h-4 w-4" /> Delete account
            </button>
          </section>
        </div>
      </div>

      {showDeleteDialog && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#14213D]/55 p-4" role="presentation">
          <section role="dialog" aria-modal="true" aria-labelledby="delete-account-heading" className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-6 shadow-2xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700">
              <Trash2 className="h-5 w-5" />
            </div>
            <h2 id="delete-account-heading" className="mt-4 text-xl font-black text-[#14213D]">Delete your account?</h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Your profile details will be anonymized, sign-in will be disabled, and your order records will remain. This action cannot be undone.
            </p>
            <form onSubmit={handleDeleteAccount} className="mt-5 space-y-4">
              {error && (
                <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
                  {error}
                </p>
              )}
              <label className="block text-xs font-bold text-[#14213D]">
                Current password
                <input required type="password" autoComplete="current-password" className={fieldClass} value={deletePassword} onChange={(event) => setDeletePassword(event.target.value)} />
              </label>
              <label className="block text-xs font-bold text-[#14213D]">
                Type DELETE to confirm
                <input required className={fieldClass} value={deleteConfirmation} onChange={(event) => setDeleteConfirmation(event.target.value)} />
              </label>
              <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                <button type="button" disabled={deletingAccount} onClick={() => setShowDeleteDialog(false)} className="rounded-xl border border-stone-200 px-4 py-3 text-sm font-bold text-stone-700 hover:bg-stone-50 disabled:opacity-60">
                  Cancel
                </button>
                <button type="submit" disabled={deletingAccount || deleteConfirmation !== 'DELETE'} className="rounded-xl bg-red-700 px-4 py-3 text-sm font-bold text-white hover:bg-red-800 disabled:opacity-50">
                  {deletingAccount ? 'Deleting…' : 'Confirm deletion'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function SectionHeading({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-[#E63B2E]">{icon}</span>
      <div>
        <h2 className="font-extrabold text-[#14213D]">{title}</h2>
        <p className="mt-1 text-xs leading-5 text-stone-500">{description}</p>
      </div>
    </div>
  );
}

function PreferenceRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-4">
      <span>
        <span className="block text-sm font-bold text-[#14213D]">{title}</span>
        <span className="mt-1 block text-xs text-stone-500">{description}</span>
      </span>
      <span className={`flex h-6 w-11 shrink-0 items-center rounded-full p-1 transition ${checked ? 'bg-[#0F8B4C]' : 'bg-stone-300'}`}>
        <input type="checkbox" className="sr-only" checked={checked} onChange={(event) => onChange(event.target.checked)} />
        <span className={`flex h-4 w-4 items-center justify-center rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`}>
          {checked && <Check className="h-3 w-3 text-[#0F8B4C]" />}
        </span>
      </span>
    </label>
  );
}
