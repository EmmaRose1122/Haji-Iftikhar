'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { getSupabaseClient } from '@/lib/supabase';

interface AdminAuthGateProps {
  supabaseAvailable: boolean;
  needsSetup: boolean;
  usernameRequired: boolean;
  onAuthenticated: (auth: { mode: 'local' | 'supabase'; token: string | null }) => void;
}

export default function AdminAuthGate({
  supabaseAvailable,
  needsSetup,
  usernameRequired,
  onAuthenticated,
}: AdminAuthGateProps) {
  const [authTab, setAuthTab] = useState<'passcode' | 'supabase'>('passcode');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSupabaseLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError('براہ کرم ای میل اور پاس ورڈ دونوں درج کریں۔');
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError('Supabase کنفیگر نہیں ہے۔');
      return;
    }

    setSubmitting(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError('لاگ ان ناکام ہوا۔ براہ کرم درست ای میل اور پاس ورڈ چیک کریں۔');
        return;
      }

      onAuthenticated({ mode: 'supabase', token: null });
    } finally {
      setSubmitting(false);
    }
  };

  const handlePasscodeSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if ((needsSetup || usernameRequired) && username.trim().length < 3) {
      setError('یوزر نیم کم از کم 3 حروف پر مشتمل ہونا چاہیے۔');
      return;
    }

    if (!password || password.length < 6) {
      setError('پاس کوڈ کم از کم 6 حروف پر مشتمل ہونا چاہیے۔');
      return;
    }

    if (needsSetup && password !== confirmPassword) {
      setError('دونوں پاس کوڈ یکساں نہیں ہیں۔ براہ کرم دوبارہ چیک کریں۔');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: needsSetup ? 'setup' : 'login',
          username: username.trim(),
          password,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        token?: string;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.token) {
        setError(data.error || 'لاگ ان میں ناکامی ہوئی۔');
        return;
      }

      onAuthenticated({ mode: 'local', token: data.token });
    } catch {
      setError('سرور سے رابطہ کرنے میں مسئلہ پیش آیا۔');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] architectural-grid-light flex flex-col justify-center px-4 py-12">
      <div className="max-w-md w-full mx-auto">
        <div className="mb-6 text-right">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0F1E2E] hover:text-[#172B40] transition-colors leading-[2]"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>واپس مرکزی ویب سائٹ پر جائیں</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-[#0F1E2E]/15 shadow-sm p-7 sm:p-8 text-right">
          <div className="flex items-center justify-between mb-6 pb-5 border-b border-[#0F1E2E]/10">
            <div>
              <p className="font-latin text-xs font-semibold uppercase tracking-wider text-[#7D612C]">
                Admin Dashboard
              </p>
              <h1 className="text-2xl font-bold text-[#0F1E2E] leading-[2]">
                {authTab === 'supabase'
                  ? 'Supabase ایڈمن لاگ ان'
                  : needsSetup
                  ? 'ایڈمن اکاؤنٹ سیٹ اپ'
                  : 'ایڈمن پینل لاگ ان'}
              </h1>
            </div>
            <div className="w-11 h-11 rounded-xl bg-[#0F1E2E]/8 flex items-center justify-center text-[#0F1E2E] shrink-0">
              {authTab === 'passcode' && needsSetup ? (
                <KeyRound className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Lock className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
          </div>

          {supabaseAvailable && (
            <div
              role="tablist"
              aria-label="لاگ ان کا طریقہ منتخب کریں"
              className="grid grid-cols-2 gap-1.5 p-1 mb-6 rounded-xl bg-[#F3EFE8] border border-[#0F1E2E]/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={authTab === 'passcode'}
                onClick={() => {
                  setAuthTab('passcode');
                  setError(null);
                }}
                className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors leading-[2] ${
                  authTab === 'passcode'
                    ? 'bg-[#0F1E2E] text-white shadow-sm'
                    : 'text-[#2C3B36] hover:text-[#0F1E2E]'
                }`}
              >
                یوزر نیم و پاس کوڈ
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authTab === 'supabase'}
                onClick={() => {
                  setAuthTab('supabase');
                  setError(null);
                }}
                className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors leading-[2] ${
                  authTab === 'supabase'
                    ? 'bg-[#0F1E2E] text-white shadow-sm'
                    : 'text-[#2C3B36] hover:text-[#0F1E2E]'
                }`}
              >
                Supabase ای میل
              </button>
            </div>
          )}

          {authTab === 'passcode' && needsSetup && (
            <div className="mb-6 p-4 rounded-xl bg-[#F3EFE8] border border-[#9A7B3E]/40 text-sm text-[#2C3B36] leading-[2.2]">
              <div className="flex items-center gap-2 font-semibold text-[#0F1E2E] mb-1">
                <ShieldCheck className="w-4 h-4 text-[#7D612C] shrink-0" aria-hidden="true" />
                <span>پہلی مرتبہ محفوظ سیٹ اپ (First-Run Setup)</span>
              </div>
              <p>
                اپنا ایڈمن یوزر نیم اور پاس کوڈ مقرر کریں، یا پروڈکشن کے لیے{' '}
                <span className="font-latin font-semibold">ADMIN_USERNAME</span> اور{' '}
                <span className="font-latin font-semibold">ADMIN_PASSCODE</span> سیٹ کریں۔
              </p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800 leading-[2.1]"
            >
              {error}
            </div>
          )}

          {authTab === 'supabase' ? (
            <form onSubmit={handleSupabaseLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
                >
                  ای میل ایڈریس <span className="font-latin text-xs text-[#647280]">(Email)</span>
                </label>
                <input
                  id="admin-email"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-sm text-left"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password-sb"
                  className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
                >
                  پاس ورڈ <span className="font-latin text-xs text-[#647280]">(Password)</span>
                </label>
                <input
                  id="admin-password-sb"
                  type="password"
                  dir="ltr"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-sm text-left"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-5 rounded-xl bg-[#0F1E2E] hover:bg-[#172B40] disabled:opacity-60 text-white font-semibold text-base transition-colors leading-[2]"
              >
                {submitting ? 'تصدیق ہو رہی ہے...' : 'لاگ ان کریں (Sign In)'}
              </button>
            </form>
          ) : (
            <form onSubmit={handlePasscodeSubmit} className="space-y-5">
              {(needsSetup || usernameRequired) && (
                <div>
                  <label
                    htmlFor="admin-username"
                    className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
                  >
                    ایڈمن یوزر نیم{' '}
                    <span className="font-latin text-xs text-[#647280]">(Username)</span>
                  </label>
                  <input
                    id="admin-username"
                    type="text"
                    dir="ltr"
                    autoComplete="username"
                    required
                    minLength={3}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="admin"
                    className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-sm text-left"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-password-local"
                  className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
                >
                  {needsSetup ? 'نیا ایڈمن پاس کوڈ' : 'ایڈمن پاس کوڈ'}{' '}
                  <span className="font-latin text-xs text-[#647280]">
                    ({needsSetup ? 'Create Passcode' : 'Passcode'})
                  </span>
                </label>
                <input
                  id="admin-password-local"
                  type="password"
                  dir="ltr"
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-sm text-left"
                />
              </div>

              {needsSetup && (
                <div>
                  <label
                    htmlFor="admin-password-confirm"
                    className="block text-sm font-semibold text-[#1A2530] mb-1.5 leading-[2]"
                  >
                    پاس کوڈ کی تصدیق{' '}
                    <span className="font-latin text-xs text-[#647280]">(Confirm Passcode)</span>
                  </label>
                  <input
                    id="admin-password-confirm"
                    type="password"
                    dir="ltr"
                    autoComplete="new-password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#0F1E2E]/20 bg-[#FBF9F5] focus:bg-white focus:border-[#0F1E2E] focus:outline-none text-sm text-left"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-5 rounded-xl bg-[#0F1E2E] hover:bg-[#172B40] disabled:opacity-60 text-white font-semibold text-base transition-colors leading-[2]"
              >
                {submitting
                  ? 'براہ کرم انتظار کریں...'
                  : needsSetup
                  ? 'اکاؤنٹ محفوظ کریں اور داخل ہوں'
                  : 'ایڈمن پینل کھولیں'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
