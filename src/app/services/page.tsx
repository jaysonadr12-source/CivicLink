import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createDocumentRequest } from '@/app/actions/document-requests';

export default async function ServicesPage() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?next=/services');
  }

  const { data: docTypes } = await supabase
    .from('document_types')
    .select('id, code, name, base_fee_centavos, sla_hours')
    .eq('is_active', true)
    .order('name', { ascending: true });

  async function submitAction(formData: FormData) {
    'use server';
    await createDocumentRequest({ ok: false, message: '' }, formData);
    redirect('/portal?requested=1');
  }

  return (
    <main id="main-content" className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-[#0B3D6E]">Request Barangay Document</h1>
      <p className="mt-1 text-sm text-slate-600">
        Piliin ang dokumento at ilagay ang purpose para makagawa ng request reference.
      </p>

      <form action={submitAction} className="mt-6 space-y-4 rounded-xl border bg-white p-6">
        <label className="block text-sm font-medium text-slate-700">
          Document Type
          <select
            name="document_type_id"
            required
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="">-- Select document --</option>
            {(docTypes ?? []).map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name} ({doc.code}) — ₱{(doc.base_fee_centavos / 100).toFixed(2)}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Purpose
          <textarea
            name="purpose"
            required
            rows={3}
            placeholder="Hal. Employment requirement, scholarship, residency proof"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>

        <button
          type="submit"
          className="rounded-lg bg-[#0B3D6E] px-4 py-2 text-sm font-semibold text-white"
        >
          Submit Request
        </button>
      </form>
    </main>
  );
}