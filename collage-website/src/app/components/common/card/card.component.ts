import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <div class="custom-card" [class.hoverable]="hoverable()">
      @if (imageUrl()) {
        <div class="card-image-wrapper">
          <img [src]="imageUrl()" [alt]="imageAlt()" loading="lazy" />
        </div>
      }
      <div class="card-content">
        <ng-content select="[card-header]"></ng-content>
        <ng-content></ng-content>
        <ng-content select="[card-footer]"></ng-content>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      width: 100%;
    }

    .custom-card {
      background: #ffffff;
      border-radius: clamp(0.75rem, 1.5vw, 1.15rem);
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 100%;
      width: 100%;
      transition: transform 0.25s ease, box-shadow 0.25s ease;

      &.hoverable:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 20px -3px rgba(0, 0, 0, 0.1);
      }
    }

    .card-image-wrapper {
      width: 100%;
      height: clamp(160px, 20vw, 210px);
      overflow: hidden;
      flex-shrink: 0;
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s ease;
      }
    }

    .custom-card.hoverable:hover img {
      transform: scale(1.05);
    }

    .card-content {
      padding: clamp(0.95rem, 2.2vw, 1.35rem);
      display: flex;
      flex-direction: column;
      gap: clamp(0.5rem, 1.2vw, 0.85rem);
      flex-grow: 1;

      ::ng-deep [card-footer] {
        margin-top: auto;
      }
    }
  `]
})
export class Card {
  hoverable = input<boolean>(true);
  imageUrl = input<string | undefined>(undefined);
  imageAlt = input<string>('Card image');
}
