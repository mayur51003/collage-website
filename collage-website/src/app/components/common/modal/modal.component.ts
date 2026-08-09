import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  template: `
    @if (isOpen()) {
      <div class="modal-backdrop" (click)="onBackdropClick()">
        <div class="modal-dialog" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3 class="modal-title">{{ title() }}</h3>
            <button class="close-btn" (click)="closeModal()">✕</button>
          </div>
          <div class="modal-body">
            <ng-content></ng-content>
          </div>
          <div class="modal-footer">
            <ng-content select="[modal-footer]"></ng-content>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.6);
      backdrop-filter: blur(3px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: clamp(0.75rem, 2vw, 1rem);
    }

    .modal-dialog {
      background: #ffffff;
      border-radius: clamp(0.75rem, 1.5vw, 1rem);
      width: 100%;
      max-width: 550px;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
      overflow: hidden;
      animation: modalPop 0.25s ease-out;
    }

    .modal-header {
      padding: clamp(0.95rem, 2vw, 1.25rem) clamp(1.1rem, 2.5vw, 1.5rem);
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .modal-title {
      font-size: clamp(1.1rem, 1.5vw + 0.65rem, 1.25rem);
      font-weight: 700;
      color: #0f172a;
      margin: 0;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: clamp(1.1rem, 1.5vw + 0.65rem, 1.25rem);
      color: #64748b;
      cursor: pointer;
      &:hover { color: #0f172a; }
    }

    .modal-body {
      padding: clamp(1.1rem, 2.5vw, 1.5rem);
      max-height: 70vh;
      overflow-y: auto;
    }

    .modal-footer {
      padding: clamp(0.85rem, 2vw, 1rem) clamp(1.1rem, 2.5vw, 1.5rem);
      border-top: 1px solid #e2e8f0;
      display: flex;
      justify-content: flex-end;
      gap: clamp(0.5rem, 1.2vw, 0.75rem);
      background-color: #f8fafc;
    }

    @keyframes modalPop {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
  `]
})
export class Modal {
  isOpen = input<boolean>(false);
  title = input<string>('Information');
  closeOnBackdrop = input<boolean>(true);

  close = output<void>();

  closeModal() {
    this.close.emit();
  }

  onBackdropClick() {
    if (this.closeOnBackdrop()) {
      this.closeModal();
    }
  }
}
