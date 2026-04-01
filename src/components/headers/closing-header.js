import { BaseHeader } from './base-header.js';

export class ClosingHeader extends BaseHeader {
  getLeftContent() {
    return `
      <button id="btn-close" class="cursor-pointer hover:scale-110 transition-transform">
        <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    `;
  }

  setupEvents() {
    super.setupEvents();

    this.querySelector('#btn-close').onclick = () => {
      this.dispatchEvent(new CustomEvent('sm-switch-scene', {
        // detail: { scene: "novel-selector" }, 
        bubbles: true, 
        composed: true 
      }));
    };
  }
}
customElements.define('closing-header', ClosingHeader);