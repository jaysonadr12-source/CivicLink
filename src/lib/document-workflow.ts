export type ProcessingStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'for_correction'
  | 'approved'
  | 'rejected'
  | 'processing'
  | 'ready_for_release'
  | 'released'
  | 'completed'
  | 'revoked';

export type PaymentStatus =
  | 'unpaid'
  | 'exempt'
  | 'pending_verification'
  | 'verified'
  | 'refunded';

const ALLOWED_TRANSITIONS: Record<ProcessingStatus, ProcessingStatus[]> = {
  draft: ['submitted'],
  submitted: ['under_review', 'for_correction', 'rejected'],
  under_review: ['for_correction', 'approved', 'rejected'],
  for_correction: ['submitted', 'rejected'],
  approved: ['processing'],
  rejected: [],
  processing: ['ready_for_release'],
  ready_for_release: ['released'],
  released: ['completed', 'revoked'],
  completed: ['revoked'],
  revoked: [],
};

export function canTransitionProcessing(from: ProcessingStatus, to: ProcessingStatus): boolean {
  return ALLOWED_TRANSITIONS[from]?.includes(to) ?? false;
}

export function canIssueDocument(processingStatus: ProcessingStatus, paymentStatus: PaymentStatus): boolean {
  const approvedStage = processingStatus === 'approved' || processingStatus === 'processing';
  const feeCleared = paymentStatus === 'verified' || paymentStatus === 'exempt';
  return approvedStage && feeCleared;
}
