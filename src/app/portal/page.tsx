import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export default async function PortalPage() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?next=/portal');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, email, account_status')
    .eq('id', user.id)
    .maybeSingle();

  const { data: resident } = await supabase
    .from('residents')
    .select('id, resident_code, residency_status')
    .eq('profile_id', user.id)
    .maybeSingle();

  const { data: requests } = resident
    ? await supabase
        .from('document_requests')
        .select('id, reference_no, processing_status, payment_status, purpose, created_at')
        .eq('resident_id', resident.id)
        .order('created_at', { ascending: false })
    : { data: [] };

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0B3D6E]">Resident Portal</h1>
          <p className="text-sm text-slate-600">
            {profile?.full_name ?? user.email} • Status: {profile?.account_status ?? 'unknown'}
          </p>
        </div>
        <Link
          href="/services"
          className="rounded-lg bg-[#0B3D6E] px-4 py-2 text-sm font-semibold text-white"
        >
          New Request
        </Link>
      </div>

      <section className="mt-6 rounded-xl border bg-white p-5">
        <h2 className="text-base font-semibold text-slate-900">My Document Requests</h2>
        {!requests || requests.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">Wala pang naisusumiteng request.</p>
        ) : (
          <ul className="mt-3 divide-y text-sm">
            {requests.map((req) => (
              <li key={req.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-slate-900">{req.reference_no}</p>
                  <p className="text-slate-600">{req.purpose}</p>
                </div>
                <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-medium uppercase">
                  {req.processing_status.replaceAll('_', ' ')}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}