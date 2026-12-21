'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createBrowserClient } from '@supabase/ssr';

function getBrowserSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY');
  }
  return createBrowserClient(url, anonKey);
}

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) {
      setErrorMsg('Please accept the data privacy notice before registering.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setDoneMsg(null);

    try {
      const supabase = getBrowserSupabase();
      const origin = window.location.origin;

      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${origin}/auth/callback?next=/portal`,
          data: {
            full_name: fullName.trim(),
            consent_accepted_at: new Date().toISOString(),
          },
        },
      });

      if (error) {
        setErrorMsg(error.message);
        return;
      }

      setDoneMsg(
        'Registration submitted. Check your email to verify your account before signing in.'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to register right now.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main-content" className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2E9E4F]">
          Resident Onboarding
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[#0B3D6E]">Create Account</h1>
        <p className="mt-1 text-sm text-slate-600">
          Register to request barangay documents, track queues, and manage appointments.
        </p>

        {errorMsg && (
          <div
            role="alert"
            aria-live="polite"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-900"
          >
            {errorMsg}
          </div>
        )}

        {doneMsg && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-900"
          >
            {doneMsg}
          </div>
        )}

        <form onSubmit={handleRegister} className="mt-5 space-y-4">
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-slate-900">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="regEmail" className="block text-sm font-semibold text-slate-900">
              Email Address
            </label>
            <input
              id="regEmail"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="regPassword" className="block text-sm font-semibold text-slate-900">
              Password (min. 8 characters)
            </label>
            <input
              id="regPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300"
              required
            />
            <span>
              I consent to the processing of my personal data for barangay service delivery
              consistent with applicable privacy notices.
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#2E9E4F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create Resident Account'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already registered?{' '}
          <Link href="/login" className="font-semibold text-[#0B3D6E] hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}