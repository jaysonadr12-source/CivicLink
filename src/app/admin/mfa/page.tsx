'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';

export default function AdminMfaPage() {
  const router = useRouter();
  const [supabase] = useState(() =>
    createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
  );

  const [factorId, setFactorId] = useState<string>('');
  const [qrCode, setQrCode] = useState<string>('');
  const [secret, setSecret] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [status, setStatus] = useState<string>('Loading MFA status...');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    async function initMfa() {
      const { data: factorsData, error: factorsErr } = await supabase.auth.mfa.listFactors();
      if (!active) return;

      if (factorsErr) {
        setError(factorsErr.message);
        setStatus('');
        return;
      }

      const verifiedTotp = factorsData.totp.find((f) => f.status === 'verified');
      if (verifiedTotp) {
        setFactorId(verifiedTotp.id);
        setStatus('Authenticator enrolled. Enter your 6-digit code to upgrade to AAL2.');
        return;
      }

      const { data: enrollData, error: enrollErr } = await supabase.auth.mfa.enroll({
        factorType: 'totp',
        friendlyName: 'CivicLink Admin TOTP',
      });

      if (!active) return;
      if (enrollErr || !enrollData) {
        setError(enrollErr?.message ?? 'Failed to start MFA enrollment.');
        setStatus('');
        return;
      }

      setFactorId(enrollData.id);
      setQrCode(enrollData.totp.qr_code);
      setSecret(enrollData.totp.secret);
      setStatus('Scan the QR code with your authenticator app, then enter the 6-digit code.');
    }

    initMfa();
    return () => {
      active = false;
    };
  }, [supabase]);

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data: challengeData, error: challengeErr } = await supabase.auth.mfa.challenge({
        factorId,
      });
      if (challengeErr || !challengeData) {
        throw new Error(challengeErr?.message ?? 'Failed to create MFA challenge.');
      }

      const { error: verifyErr } = await supabase.auth.mfa.verify({
        factorId,
        challengeId: challengeData.id,
        code: code.trim(),
      });
      if (verifyErr) {
        throw new Error(verifyErr.message);
      }

      router.refresh();
      router.push('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verification failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main-content" className="mx-auto max-w-lg px-4 py-12">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-[#0B3D6E]">Admin MFA Verification (AAL2)</h1>
        {status && <p className="mt-2 text-sm text-slate-600">{status}</p>}

        {qrCode && (
          <div className="mt-4 flex flex-col items-center gap-2 rounded-lg border bg-slate-50 p-4">
            <img src={qrCode} alt="TOTP QR Code" className="h-44 w-44" />
            <p className="text-xs text-slate-500 break-all">Secret: {secret}</p>
          </div>
        )}

        <form onSubmit={handleVerify} className="mt-4 space-y-3">
          <label className="block text-sm font-medium text-slate-700">
            6-Digit Authenticator Code
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading || !factorId}
            className="w-full rounded-lg bg-[#0B3D6E] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify & Continue to Admin'}
          </button>
        </form>
      </div>
    </main>
  );
}