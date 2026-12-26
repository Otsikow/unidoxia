export type RequiredStudentDocument = {
  type: string;
  label: string;
  acceptableTypes: string[];
};

type DocumentReview = {
  admin_review_status?: string | null;
  admin_reviewed_by?: string | null;
  verified_status?: string | null;
  verified_by?: string | null;
  reviewer?: { role?: string | null } | null;
};

export function getStudentDocumentReviewBadge(doc: DocumentReview): {
  label: string;
  variant: 'default' | 'secondary' | 'destructive' | 'outline';
  description?: string;
} {
  if (doc.admin_review_status === 'admin_rejected') {
    return { label: 'Rejected by UniDoxia - Resubmit Required', variant: 'destructive' };
  }
  if (doc.admin_review_status === 'awaiting_admin_review') {
    return { label: 'Pending UniDoxia Review', variant: 'secondary' };
  }

  // A shared verification flag alone never establishes university attribution.
  const universityReview = Boolean(doc.verified_by)
    && doc.verified_by !== doc.admin_reviewed_by
    && ['partner', 'school_rep'].includes(doc.reviewer?.role ?? '');
  if (universityReview && ['verified', 'accepted'].includes(doc.verified_status ?? '')) {
    return { label: 'Verified by University', variant: 'default' };
  }
  if (universityReview && doc.verified_status === 'rejected') {
    return { label: 'Rejected by University', variant: 'destructive' };
  }
  if (universityReview && doc.verified_status === 'needs_resubmission') {
    return { label: 'University Requests Resubmission', variant: 'destructive' };
  }
  if (doc.admin_review_status === 'ready_for_university_review') {
    return {
      label: 'Approved by UniDoxia', variant: 'outline',
      description: 'University verification has not been confirmed.',
    };
  }
  if (doc.verified_status === 'rejected') {
    return { label: 'Rejected', variant: 'destructive' };
  }
  if (['verified', 'accepted'].includes(doc.verified_status ?? '')) {
    const internalReview = ['agent', 'admin', 'staff', 'counselor', 'verifier'].includes(doc.reviewer?.role ?? '');
    return { label: internalReview ? 'Approved by UniDoxia' : 'Verified', variant: 'default' };
  }
  return { label: 'Pending Review', variant: 'secondary' };
}

export const REQUIRED_STUDENT_DOCUMENTS: RequiredStudentDocument[] = [
  { type: 'passport', label: 'Passport photo page', acceptableTypes: ['passport', 'passport_photo_page'] },
  { type: 'passport_photo', label: 'Passport-style photo', acceptableTypes: ['passport_photo'] },
  { type: 'transcript', label: 'Transcript(s)', acceptableTypes: ['transcript'] },
  { type: 'degree_certificate', label: 'Academic or degree certificate', acceptableTypes: ['degree_certificate', 'academic_certificate', 'certificate'] },
  { type: 'wassce_waec', label: 'WASSCE or WAEC results', acceptableTypes: ['wassce_waec', 'wassce', 'waec', 'secondary_school_results'] },
  { type: 'sop', label: 'Statement of purpose', acceptableTypes: ['sop', 'personal_statement'] },
  { type: 'reference_letter_1', label: 'Reference letter 1', acceptableTypes: ['reference_letter_1'] },
  { type: 'reference_letter_2', label: 'Reference letter 2', acceptableTypes: ['reference_letter_2'] },
  { type: 'cv', label: 'CV', acceptableTypes: ['cv'] },
];

export const ENGLISH_PROOF_DOCUMENT: RequiredStudentDocument = {
  type: 'english_proof',
  label: 'English proof',
  acceptableTypes: [
    'english_proof',
    'english_test_certificate', 'english_medium_letter', 'english_proficiency',
    'ielts', 'toefl', 'pte', 'duolingo', 'english_test',
    'wassce_waec', 'wassce', 'waec', 'secondary_school_results',
  ],
};

export const isEnglishProofComplete = (documents: { document_type: string }[]) => {
  const uploadedTypes = new Set(documents.map((doc) => doc.document_type.toLowerCase()));
  return ENGLISH_PROOF_DOCUMENT.acceptableTypes.some((type) => uploadedTypes.has(type.toLowerCase()));
};

export const getMissingRequiredStudentDocuments = (
  documents: { document_type: string }[],
): RequiredStudentDocument[] => {
  const uploadedTypes = new Set(documents.map((doc) => doc.document_type.toLowerCase()));
  const missing = REQUIRED_STUDENT_DOCUMENTS.filter(
    (requirement) => !requirement.acceptableTypes.some((type) => uploadedTypes.has(type.toLowerCase())),
  );
  if (!isEnglishProofComplete(documents)) {
    missing.push(ENGLISH_PROOF_DOCUMENT);
  }
  return missing;
};

export const areRequiredStudentDocumentsComplete = (documents: { document_type: string }[]) =>
  getMissingRequiredStudentDocuments(documents).length === 0;
