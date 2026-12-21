'use client';

import { useState } from 'react';

export default function VerifyPage() {
  const [refCode, setRefCode] = useState('CL-2026-004821');
  const [status, setStatus] = useState<'idle' | 'valid' | 'revoked' | 'not_found'>('idle');

  function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    const code = refCode.trim().toUpperCase();
    if (code === 'CL-2026-004821') setStatus('valid');
    else if (code === 'CL-2025-000112') setStatus('revoked');
    else setStatus('not_found');
  }

  return (
    <main id="main-content" className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-[#0B3D6E]">Public QR Document Verification</h1>
      <p className="mt-2 text-sm text-slate-600">
        Minimal-disclosure lookup: verifies validity and expiration without exposing full resident PII.
      </p>

      <form onSubmit={handleVerify} className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <label htmlFor="refCode" className="block text-sm font-semibold text-slate-900">
          Certificate Reference ID
        </label>
        <input
          id="refCode"
          type="text"
          value={refCode}
          onChange={(e) => setRefCode(e.target.value)}
          className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 tabular-nums"
          required
        />
        <p className="mt-1.5 text-xs text-slate-500">
          Demo: <code>CL-2026-004821</code> (valid) or <code>CL-2025-000112</code> (revoked).
        </p>
        <button
          type="submit"
          className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#0B3D6E] px-5 py-2.5 font-semibold text-white hover:bg-[#082d52]"
        >
          Check Authenticity
        </button>

        {status === 'valid' && (
          <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
            <strong>● VALID</strong> — Barangay Clearance · Holder: J. D. C. (masked for privacy).
          </div>
        )}
        {status === 'revoked' && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-900">
            <strong>✕ REVOKED</strong> — This certificate has been superseded or revoked.
          </div>
        )}
        {status === 'not_found' && (
          <div className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
            <strong>▲ NOT FOUND</strong> — No matching record for this reference ID.
          </div>
        )}
      </form>
    </main>
  );
}
