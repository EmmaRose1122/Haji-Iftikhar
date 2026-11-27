'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { getSupabaseClient } from '@/lib/supabase';

interface AdminAuthGateProps {
  mode: 'supabase' | 'local';
  needsSetup: boolean;
  onAuthenticated: (token: string | null) => void;
}

export default function AdminAuthGate({
  mode,
  needsSetup,
  onAuthenticated,
}: AdminAuthGateProps) {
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

      onAuthenticated(null);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLocalSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!password || password.length < 6) {
      setError('پاس ورڈ کم از کم 6 حروف پر مشتمل ہونا چاہیے۔');
      return;
    }

    if (needsSetup && password !== confirmPassword) {
      setError('دونوں پاس ورڈ یکساں نہیں ہیں۔ براہ کرم دوبارہ چیک کریں۔');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: needsSetup ? 'setup' : 'login',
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

      onAuthenticated(data.token);
    } catch {
      setError('سرور سے رابطہ کرنے میں مسئلہ پیش آیا۔');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] islamic-pattern-light flex flex-col justify-center px-4 py-12">
      <div className="max-w-md w-full mx-auto">
        <div className="mb-6 text-right">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#064E3B] hover:text-[#047857] transition-colors leading-[2]"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>واپس مرکزی ویب سائٹ پر جائیں</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-[#064E3B]/15 shadow-sm p-7 sm:p-8 text-right">
          <div className="flex items-center justify-between mb-6 pb-5 border-b border-[#064E3B]/10">
            <div>
              <p className="font-latin text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
                Admin Dashboard
              </p>
              <h1 className="text-2xl font-bold text-[#064E3B] leading-[2]">
                {mode === 'supabase'
                  ? 'ایڈمن لاگ ان'
                  : needsSetup
                  ? 'ایڈمن پاس ورڈ سیٹ اپ'
                  : 'ایڈمن پینل لاگ ان'}
              </h1>
            </div>
            <div className="w-11 h-11 rounded-xl bg-[#064E3B]/8 flex items-center justify-center text-[#064E3B] shrink-0">
              {needsSetup ? (
                <KeyRound className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Lock className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
          </div>

          {mode === 'local' && needsSetup && (
            <div className="mb-6 p-4 rounded-xl bg-[#F3EFE7] border border-[#D4AF37]/40 text-sm text-[#2C3B36] leading-[2.2]">
              <div className="flex items-center gap-2 font-semibold text-[#064E3B] mb-1">
                <ShieldCheck className="w-4 h-4 text-[#B8860B] shrink-0" aria-hidden="true" />
                <span>پہلی مرتبہ محفوظ رسائی (First-Run Setup)</span>
              </div>
              <p>
                اپنا ایڈمن پاس ورڈ مقرر کریں تاکہ پروفائل، فلاحی منصوبے اور میڈیا گیلری کا انتظام محفوظ رہے۔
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

          {mode === 'supabase' ? (
            <form onSubmit={handleSupabaseLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-sm font-semibold text-[#1A2421] mb-1.5 leading-[2]"
                >
                  ای میل ایڈریس <span className="font-latin text-xs text-[#6A7B75]">(Email)</span>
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
                  className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#064E3B]/20 bg-[#FAF8F5] focus:bg-white focus:border-[#064E3B] focus:outline-none text-sm text-left"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password-sb"
                  className="block text-sm font-semibold text-[#1A2421] mb-1.5 leading-[2]"
                >
                  پاس ورڈ <span className="font-latin text-xs text-[#6A7B75]">(Password)</span>
                </label>
                <input
                  id="admin-password-sb"
                  type="password"
                  dir="ltr"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#064E3B]/20 bg-[#FAF8F5] focus:bg-white focus:border-[#064E3B] focus:outline-none text-sm text-left"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-5 rounded-xl bg-[#064E3B] hover:bg-[#047857] disabled:opacity-60 text-white font-semibold text-base transition-colors leading-[2]"
              >
                {submitting ? 'تصدیق ہو رہی ہے...' : 'لاگ ان کریں (Sign In)'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLocalSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-password-local"
                  className="block text-sm font-semibold text-[#1A2421] mb-1.5 leading-[2]"
                >
                  {needsSetup ? 'نیا ایڈمن پاس ورڈ' : 'ایڈمن پاس ورڈ'}{' '}
                  <span className="font-latin text-xs text-[#6A7B75]">
                    ({needsSetup ? 'Create Password' : 'Password'})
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
                  className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#064E3B]/20 bg-[#FAF8F5] focus:bg-white focus:border-[#064E3B] focus:outline-none text-sm text-left"
                />
              </div>

              {needsSetup && (
                <div>
                  <label
                    htmlFor="admin-password-confirm"
                    className="block text-sm font-semibold text-[#1A2421] mb-1.5 leading-[2]"
                  >
                    پاس ورڈ کی تصدیق{' '}
                    <span className="font-latin text-xs text-[#6A7B75]">(Confirm Password)</span>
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
                    className="font-latin w-full px-4 py-2.5 rounded-xl border border-[#064E3B]/20 bg-[#FAF8F5] focus:bg-white focus:border-[#064E3B] focus:outline-none text-sm text-left"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-5 rounded-xl bg-[#064E3B] hover:bg-[#047857] disabled:opacity-60 text-white font-semibold text-base transition-colors leading-[2]"
              >
                {submitting
                  ? 'براہ کرم انتظار کریں...'
                  : needsSetup
                  ? 'پاس ورڈ محفوظ کریں اور داخل ہوں'
                  : 'ایڈمن پینل کھولیں'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
