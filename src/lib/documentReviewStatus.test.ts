import { describe, expect, it } from 'vitest';
import { getStudentDocumentReviewBadge } from './studentDocuments';

const approved = {
  admin_review_status: 'ready_for_university_review',
  admin_reviewed_by: 'internal-reviewer',
  verified_status: 'verified',
  verified_by: 'internal-reviewer',
};

describe('document review attribution', () => {
  it.each(['agent', 'staff', 'admin', 'counselor', 'verifier'])('does not attribute %s approval to a university', (role) => {
    expect(getStudentDocumentReviewBadge({ ...approved, reviewer: { role } }).label).toBe('Approved by UniDoxia');
  });
  it.each([null, { role: null }])('does not infer a university when reviewer details are unavailable', (reviewer) => {
    expect(getStudentDocumentReviewBadge({ ...approved, verified_by: 'other', reviewer }).label).toBe('Approved by UniDoxia');
  });
  it.each(['partner', 'school_rep'])('attributes a distinct confirmed %s review to a university', (role) => {
    expect(getStudentDocumentReviewBadge({ ...approved, verified_by: 'university-reviewer', reviewer: { role } }).label).toBe('Verified by University');
  });
  it('does not relabel an internal approval if the same reviewer later becomes a partner', () => {
    expect(getStudentDocumentReviewBadge({ ...approved, reviewer: { role: 'partner' } }).label).toBe('Approved by UniDoxia');
  });
  it('preserves internal rejection and pending review', () => {
    expect(getStudentDocumentReviewBadge({ ...approved, admin_review_status: 'admin_rejected' }).label).toBe('Rejected by UniDoxia - Resubmit Required');
    expect(getStudentDocumentReviewBadge({ ...approved, admin_review_status: 'awaiting_admin_review' }).label).toBe('Pending UniDoxia Review');
  });
  it('attributes rejection only with a confirmed university reviewer', () => {
    expect(getStudentDocumentReviewBadge({ ...approved, verified_status: 'rejected', verified_by: 'university-reviewer', reviewer: { role: 'partner' } }).label).toBe('Rejected by University');
  });
  it('does not claim university verification from a legacy flag alone', () => {
    expect(getStudentDocumentReviewBadge({ verified_status: 'verified' }).label).toBe('Verified');
  });
});