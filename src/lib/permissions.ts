export const PERMISSIONS = {
  DOCS_SUBMIT: 'docs.submit',
  DOCS_REVIEW: 'docs.review',
  DOCS_APPROVE: 'docs.approve',
  DOCS_ISSUE_QR: 'docs.issue_qr',
  DOCS_REVOKE: 'docs.revoke',
  PAYMENTS_VERIFY: 'payments.verify',
  QUEUE_MANAGE: 'queue.manage',
  COMPLAINTS_VIEW_CONFIDENTIAL: 'complaints.view_confidential',
  CMS_PUBLISH: 'cms.publish',
  ADMIN_RBAC_MANAGE: 'admin.rbac.manage',
  AUDIT_VIEW: 'audit.view',
} as const;

export type PermissionKey = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];
