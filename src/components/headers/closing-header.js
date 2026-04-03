import { BaseHeader } from './base-header.js';

export class ClosingHeader extends BaseHeader {
  getLeftContent() {
    return `
      <button id="btn-close" class="w-10 h-10 text-white cursor-pointer hover:scale-110 transition-transform flex items-center justify-center">
        <img src="assets/Images/Buttons/Close_2x.png" class="w-10 h-10" />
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