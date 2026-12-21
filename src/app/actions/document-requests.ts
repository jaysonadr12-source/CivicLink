'use server';

import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export type CreateRequestState = {
  ok: boolean;
  message: string;
  referenceNo?: string;
};

export async function createDocumentRequest(
  _prevState: CreateRequestState,
  formData: FormData
): Promise<CreateRequestState> {
  const documentTypeId = String(formData.get('document_type_id') ?? '').trim();
  const purpose = String(formData.get('purpose') ?? '').trim();

  if (!documentTypeId || !purpose) {
    return { ok: false, message: 'Piliin ang document type at ilagay ang purpose.' };
  }

  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, message: 'Kailangan mong mag-login muna.' };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('account_status, deleted_at')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile || profile.deleted_at || profile.account_status !== 'active') {
    return { ok: false, message: 'Hindi active ang account mo para mag-request.' };
  }

  const { data: resident, error: residentErr } = await supabase
    .from('residents')
    .select('id')
    .eq('profile_id', user.id)
    .is('deleted_at', null)
    .maybeSingle();

  if (residentErr || !resident) {
    return {
      ok: false,
      message: 'Walang naka-link na resident record sa account mo.',
    };
  }

  const referenceNo = `CL-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  const { error: insertErr } = await supabase.from('document_requests').insert({
    reference_no: referenceNo,
    resident_id: resident.id,
    document_type_id: documentTypeId,
    purpose,
    processing_status: 'submitted',
  });

  if (insertErr) {
    return { ok: false, message: `Insert failed: ${insertErr.message}` };
  }

  revalidatePath('/portal');
  revalidatePath('/services');
  revalidatePath('/admin');

  return {
    ok: true,
    message: 'Naisumite na ang document request.',
    referenceNo,
  };
}