export interface AdmissionInquiry {
  fullName: string;
  email: string;
  phone: string;
  courseInterested: string;
  category: string;
  address: string;
  message?: string;
}

export interface FormSubmissionState {
  isSubmitting: boolean;
  isSuccess: boolean;
  errorMessage: string | null;
}