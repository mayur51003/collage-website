import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SectionTitle } from '../../components/common/section-title/section-title.component';
import { Input } from '../../components/common/input/input.component';
import { Button } from '../../components/common/button/button.component';
import { Accordion } from '../../components/common/accordion/accordion.component';
import { Modal } from '../../components/common/modal/modal.component';
import { Select, SelectOption } from '../../components/common/select/select.component';
import { CollegeDataService } from '../../services/college-data.service';
import { AdmissionService } from '../../services/admission.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, SectionTitle, Input, Button, Accordion, Modal, Select],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class Contact {
  private fb = inject(FormBuilder);
  private dataService = inject(CollegeDataService);
  private admissionService = inject(AdmissionService);
  departments = this.dataService.departments;
  faqs = this.dataService.faqs;
  submissionState = this.admissionService.submissionState;
  randomRef = Math.floor(100000 + Math.random() * 900000);

  courseOptions = computed<SelectOption[]>(() => {
    const opts: SelectOption[] = [];
    for (const dept of this.departments()) {
      for (const c of dept.courses) {
        opts.push({
          value: c.name,
          label: c.name,
          group: dept.name
        });
      }
    }
    return opts;
  });

  categoryOptions: SelectOption[] = [
    { value: 'Science', label: 'Science' },
    { value: 'Commerce', label: 'Commerce' },
    { value: 'Arts', label: 'Arts' },
  ];
  // Reactive Form Definition
  admissionForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    courseInterested: ['', Validators.required],
    category: ['', Validators.required],
    address: ['', [Validators.required, Validators.minLength(5)]],
    message: ['']
  });
  onFieldChange(field: string, value: string) {
    this.admissionForm.get(field)?.setValue(value);
    this.admissionForm.get(field)?.markAsTouched();
  }
  isFieldInvalid(fieldName: string): boolean {
    const control = this.admissionForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
  getErrorMessage(fieldName: string): string | null {
    const control = this.admissionForm.get(fieldName);
    if (!control || !control.invalid || (!control.dirty && !control.touched)) {
      return null;
    }
    if (control.hasError('required')) return 'This field is required';
    if (control.hasError('email')) return 'Please enter a valid email address';
    if (control.hasError('pattern')) return 'Please enter a valid 10-digit mobile number';
    if (control.hasError('minlength')) return 'Minimum length not met';
    return 'Invalid field value';
  }
  async onSubmit() {
    if (this.admissionForm.invalid) {
      this.admissionForm.markAllAsTouched();
      return;
    }
    const formVal = this.admissionForm.value as any;
    await this.admissionService.submitInquiry(formVal);
  }
  onModalClose() {
    this.admissionService.resetState();
    this.admissionForm.reset();
  }
}
