import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';

const ALLOWED_ADMIN_ROLES = new Set(['admin', 'super_admin', 'staff']);

export default async function AdminPortalPage() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?next=/admin');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, full_name, account_status, deleted_at, mfa_enrolled')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile || profile.deleted_at || profile.account_status !== 'active') {
    redirect('/portal?error=account_inactive');
  }

  const { data: userRoles } = await supabase
    .from('user_roles')
    .select('roles(name)')
    .eq('user_id', user.id);

  const roleNames = (userRoles ?? [])
    .flatMap((row) => {
      const r = row.roles as { name?: string } | { name?: string }[] | null;
      if (!r) return [];
      return Array.isArray(r) ? r.map((x) => x.name) : [r.name];
    })
    .filter((name): name is string => Boolean(name));

  const hasAdminRole = roleNames.some((role) => ALLOWED_ADMIN_ROLES.has(role));

  if (!hasAdminRole) {
    return (
      <main id="main-content" className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <h1 className="text-xl font-bold text-red-900">403 — Access Denied</h1>
          <p className="mt-2 text-sm text-red-800">
            Your account does not have an authorized barangay staff or admin role.
          </p>
        </div>
      </main>
    );
  }

  const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  const isMfaVerified = aalData?.currentLevel === 'aal2';

  if (!isMfaVerified) {
    return (
      <main id="main-content" className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
          <h1 className="text-xl font-bold text-amber-900">MFA Verification Required</h1>
          <p className="mt-2 text-sm text-amber-800">
            Admin access requires multi-factor authentication (AAL2). Enroll or verify an
            authenticator factor before continuing.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-[#0B3D6E]">Admin Portal (RBAC &amp; MFA Gated)</h1>
      <p className="mt-1 text-sm text-slate-600">
        Signed in as {profile.full_name} ({roleNames.join(', ')}).
      </p>
    </main>
  );
}