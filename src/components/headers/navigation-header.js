// navigation-header.js
import { BaseHeader } from './base-header.js';

export class NavigationHeader extends BaseHeader {
  getLeftContent() {
    return `
      <button id="btn-nav" class="cursor-pointer hover:scale-110 transition-transform">
        <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    `;
  }

  setupEvents() {
    // WICHTIG: Ruft die Events für 'Legal' und 'Settings' aus dem BaseHeader auf!
    super.setupEvents();

    this.querySelector('#btn-nav').onclick = () => {
      this.dispatchEvent(new CustomEvent('sm-switch-scene', { 
        // detail: { scene: "novel-selector" },
        bubbles: true, 
        composed: true 
      }));
    };
  }
}
customElements.define('navigation-header', NavigationHeader);