import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  template: `
    <div class="section-title-container" [class.text-center]="align() === 'center'">
      @if (badge()) {
        <span class="title-badge">{{ badge() }}</span>
      }
      <h2 class="main-heading">{{ title() }}</h2>
      @if (subtitle()) {
        <p class="sub-heading" [class.mx-auto]="align() === 'center'">{{ subtitle() }}</p>
      }
      <div class="title-line" [class.mx-auto]="align() === 'center'"></div>
    </div>
  `,
  styles: [`
    .section-title-container {
      margin-bottom: clamp(1.5rem, 3.5vw, 2.5rem);

      &.text-center { text-align: center; }
    }

    .title-badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #2563eb;
      background-color: rgba(37, 99, 235, 0.1);
      border-radius: 9999px;
      margin-bottom: 0.5rem;
    }

    .main-heading {
      font-family: 'Outfit', sans-serif;
      font-size: clamp(1.4rem, 2.5vw + 0.6rem, 2.25rem);
      font-weight: 800;
      color: #0f172a;
      line-height: 1.2;
      margin: 0 0 0.5rem 0;
    }

    .sub-heading {
      font-size: clamp(0.9rem, 1.2vw + 0.4rem, 1.05rem);
      color: #64748b;
      margin: 0 0 1rem 0;
      max-width: 650px;

      &.mx-auto {
        margin-left: auto;
        margin-right: auto;
      }
    }

    .title-line {
      height: 4px;
      width: 60px;
      background: linear-gradient(90deg, #2563eb, #3b82f6);
      border-radius: 2px;
      &.mx-auto { margin-left: auto; margin-right: auto; }
    }
  `]
})
export class SectionTitle {
  title = input.required<string>();
  subtitle = input<string>('');
  badge = input<string>('');
  align = input<'left' | 'center'>('center');
}
