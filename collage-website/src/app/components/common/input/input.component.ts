import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-input',
  template: `
    <div class="input-group">
      @if (label()) {
        <label [for]="id()" class="input-label">
          {{ label() }}
          @if (required()) { <span class="required-star">*</span> }
        </label>
      }

      @if (isTextarea()) {
        <textarea
          [id]="id()"
          [placeholder]="placeholder()"
          [value]="value()"
          [disabled]="disabled()"
          [rows]="rows()"
          class="form-control"
          [class.is-invalid]="errorMessage()"
          (input)="onInputChange($event)"></textarea>
      } @else {
        <input
          [id]="id()"
          [type]="type()"
          [placeholder]="placeholder()"
          [value]="value()"
          [disabled]="disabled()"
          class="form-control"
          [class.is-invalid]="errorMessage()"
          (input)="onInputChange($event)" />
      }

      @if (errorMessage()) {
        <span class="error-msg">{{ errorMessage() }}</span>
      }
    </div>
  `,
  styles: [`
    .input-group {
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
      margin-bottom: 1rem;
      width: 100%;
    }

    .input-label {
      font-size: clamp(0.8rem, 0.8vw + 0.55rem, 0.875rem);
      font-weight: 600;
      color: #334155;
    }

    .required-star { color: #dc2626; margin-left: 2px; }

    .form-control {
      width: 100%;
      padding: clamp(0.5rem, 1.2vw, 0.625rem) clamp(0.65rem, 1.5vw, 0.875rem);
      font-size: clamp(0.875rem, 1vw + 0.6rem, 0.95rem);
      border: 1px solid #cbd5e1;
      border-radius: clamp(0.375rem, 1vw, 0.5rem);
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      background-color: #ffffff;
      font-family: inherit;

      &:focus {
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
      }

      &:disabled {
        background-color: #f1f5f9;
        cursor: not-allowed;
      }

      &.is-invalid {
        border-color: #dc2626;
        &:focus { box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15); }
      }
    }

    .error-msg {
      font-size: 0.775rem;
      color: #dc2626;
      font-weight: 500;
    }
  `]
})
export class Input {
  id = input<string>('input-' + Math.random().toString(36).substring(2, 9));
  label = input<string>('');
  type = input<string>('text');
  placeholder = input<string>('');
  value = input<string>('');
  required = input<boolean>(false);
  disabled = input<boolean>(false);
  isTextarea = input<boolean>(false);
  rows = input<number>(4);
  errorMessage = input<string | null>(null);

  valueChange = output<string>();

  onInputChange(event: Event) {
    const val = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this.valueChange.emit(val);
  }
}
