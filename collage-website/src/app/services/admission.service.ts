import { Injectable, signal } from '@angular/core';
import { AdmissionInquiry, FormSubmissionState } from '../models/admission.model';

@Injectable({
  providedIn: 'root'
})
export class AdmissionService {
  submissionState = signal<FormSubmissionState>({
    isSubmitting: false,
    isSuccess: false,
    errorMessage: null
  });

  async submitInquiry(data: AdmissionInquiry): Promise<boolean> {
    this.submissionState.set({
      isSubmitting: true,
      isSuccess: false,
      errorMessage: null
    });

    try {
      await new Promise(resolve => setTimeout(resolve, 1200));

      this.submissionState.set({
        isSubmitting: false,
        isSuccess: true,
        errorMessage: null
      });

      return true;
    } catch (err) {
      this.submissionState.set({
        isSubmitting: false,
        isSuccess: false,
        errorMessage: 'Failed to submit admission inquiry. Please try again.'
      });
      return false;
    }
  }

  resetState() {
    this.submissionState.set({
      isSubmitting: false,
      isSuccess: false,
      errorMessage: null
    });
  }
}
