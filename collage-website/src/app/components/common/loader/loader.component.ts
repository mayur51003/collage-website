import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loader',
  template: `
    @if (fullScreen()) {
      <div class="full-screen-overlay">
        <div class="spinner-ring"></div>
        <p class="loader-text">{{ message() }}</p>
      </div>
    } @else {
      <div class="inline-loader">
        <div class="spinner-ring"></div>
        @if (message()) { <p class="loader-text">{{ message() }}</p> }
      </div>
    }
  `,
  styles: [`
    .full-screen-overlay {
      position: fixed;
      inset: 0;
      background-color: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(4px);
      z-index: 9999;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .inline-loader {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }

    .spinner-ring {
      width: 45px;
      height: 45px;
      border: 4px solid #e2e8f0;
      border-top-color: #2563eb;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    .loader-text {
      margin-top: 0.75rem;
      font-size: 0.9rem;
      font-weight: 600;
      color: #475569;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class Loader {
  fullScreen = input<boolean>(false);
  message = input<string>('Loading...');
}
