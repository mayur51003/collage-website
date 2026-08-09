import { Component, input, output } from "@angular/core";

@Component({
  selector: 'app-button',
  template: `
    <button
      [type]="type()"
      [disabled]="disabled() || loading()"
      [class]="'custom-btn btn-' + variant() + ' btn-' + size() + (fullWidth() ? ' full-width' : '')"
      (click)="handleClick($event)"
    >
      @if (loading()) {
        <span class="btn-spinner"></span>
      }
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    .custom-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: clamp(0.35rem, 1vw, 0.5rem);
      font-weight: 600;
      border-radius: clamp(0.375rem, 1vw, 0.5rem);
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.2s ease-in-out;
      font-family: inherit;
      outline: none;
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }
    .full-width { width: 100%; }
    
    .btn-sm { padding: clamp(0.3rem, 0.8vw, 0.425rem) clamp(0.6rem, 1.2vw, 0.85rem); font-size: clamp(0.775rem, 0.7vw + 0.55rem, 0.875rem); }
    .btn-md { padding: clamp(0.45rem, 1.2vw, 0.625rem) clamp(0.875rem, 1.8vw, 1.35rem); font-size: clamp(0.875rem, 0.8vw + 0.62rem, 1rem); }
    .btn-lg { padding: clamp(0.65rem, 1.6vw, 0.875rem) clamp(1.25rem, 2.5vw, 1.75rem); font-size: clamp(0.95rem, 1vw + 0.7rem, 1.125rem); }
   
    .btn-primary {
      background: linear-gradient(135deg, #1e3a8a, #2563eb);
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
      &:hover:not(:disabled) { background: linear-gradient(135deg, #1e40af, #1d4ed8); transform: translateY(-1px); }
    }
    .btn-secondary {
      background: #f1f5f9;
      color: #0f172a;
      border-color: #cbd5e1;
      &:hover:not(:disabled) { background: #e2e8f0; }
    }
    .btn-outline {
      background: transparent;
      color: #2563eb;
      border-color: #2563eb;
      &:hover:not(:disabled) { background: rgba(37, 99, 235, 0.08); }
    }
    .btn-danger {
      background: #dc2626;
      color: #ffffff;
      &:hover:not(:disabled) { background: #b91c1c; }
    }
    .btn-spinner {
      width: 1rem;
      height: 1rem;
      border: 2px solid currentColor;
      border-right-color: transparent;
      border-radius: 50%;
      animation: spin 0.75s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class Button {
  variant = input<'primary' | 'secondary' | 'outline' | 'danger'>('primary');
  size = input<'sm' | 'md' | 'lg'>('md');
  type = input<'button' | 'submit' | 'reset'>('button');
  disabled = input<boolean>(false);
  loading = input<boolean>(false);
  fullWidth = input<boolean>(false);

  btnClick = output<MouseEvent>();

  handleClick(event: MouseEvent){
    if(!this.disabled() && !this.loading()){
      this.btnClick.emit(event)
    }
  }
}
