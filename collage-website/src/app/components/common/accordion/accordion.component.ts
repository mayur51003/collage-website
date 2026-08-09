import { Component, input, signal } from '@angular/core';
import { FAQItem } from '../../../models/common.model';

@Component({
  selector: 'app-accordion',
  template: `
    <div class="accordion-group">
      @for (item of items(); track item.id) {
        <div class="accordion-item" [class.active]="expandedId() === item.id">
          <button class="accordion-header" (click)="toggle(item.id)">
            <span class="question-text">{{ item.question }}</span>
            <i class="bi bi-chevron-down chevron-icon" [class.rotated]="expandedId() === item.id"></i>
          </button>
          <div class="accordion-content" [class.expanded]="expandedId() === item.id">
            <div class="accordion-body-inner">
              <div class="accordion-body">
                <p>{{ item.answer }}</p>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .accordion-group {
      display: flex;
      flex-direction: column;
      gap: clamp(0.5rem, 1.2vw, 0.75rem);
    }

    .accordion-item {
      border: 1px solid #e2e8f0;
      border-radius: clamp(0.5rem, 1.2vw, 0.75rem);
      overflow: hidden;
      background: #ffffff;
      transition: border-color 0.3s ease, box-shadow 0.3s ease;

      &.active {
        border-color: #2563eb;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.08);
      }
    }

    .accordion-header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: clamp(0.75rem, 1.8vw, 1rem) clamp(0.95rem, 2.2vw, 1.25rem);
      background: none;
      border: none;
      cursor: pointer;
      text-align: left;
      font-size: clamp(0.875rem, 0.8vw + 0.65rem, 1rem);
      font-weight: 600;
      color: #1e293b;
      transition: color 0.2s ease;

      &:hover {
        color: #2563eb;
      }
    }

    .chevron-icon {
      font-size: clamp(0.875rem, 1vw, 1rem);
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s ease;
      color: #64748b;
      display: inline-block;
      &.rotated { transform: rotate(180deg); color: #2563eb; }
    }

    .accordion-content {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 0.35s cubic-bezier(0.4, 0, 0.2, 1);

      &.expanded {
        grid-template-rows: 1fr;
      }
    }

    .accordion-body-inner {
      overflow: hidden;
    }

    .accordion-body {
      padding: clamp(0.6rem, 1.2vw, 0.75rem) clamp(0.95rem, 2.2vw, 1.25rem) clamp(0.95rem, 2.2vw, 1.25rem) clamp(0.95rem, 2.2vw, 1.25rem);
      color: #475569;
      font-size: clamp(0.85rem, 0.8vw + 0.6rem, 0.95rem);
      line-height: 1.65;
      border-top: 1px solid #f1f5f9;
      opacity: 0;
      transform: translateY(-8px);
      transition: opacity 0.3s ease 0.05s, transform 0.3s ease 0.05s;

      p {
        margin: 0;
      }
    }

    .accordion-content.expanded .accordion-body {
      opacity: 1;
      transform: translateY(0);
    }
  `]
})
export class Accordion {
  items = input.required<FAQItem[]>();
  expandedId = signal<string | null>(null);

  toggle(id: string) {
    this.expandedId.update(current => (current === id ? null : id));
  }
}
