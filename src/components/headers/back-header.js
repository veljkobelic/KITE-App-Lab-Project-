import { BaseHeader } from './base-header.js';

export class BackHeader extends BaseHeader {
  getLeftContent() {
    return `
      <button id="btn-back" class="flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform group text-white">
        <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7" />
        </svg>
        <span class="text-3xl font-sans tracking-wide">Zurück</span>
      </button>
    `;
  }

  setupEvents() {
    
    super.setupEvents();

    this.querySelector('#btn-back').onclick = () => {
      this.dispatchEvent(new CustomEvent("sm-switch-scene", {
        detail: { scene: "novel-selector" },
        bubbles: true,
        composed: true
      }));
    };
  }
}
customElements.define('back-header', BackHeader);