import { BaseHeader } from './base-header.js';

export class ClosingHeader extends BaseHeader {
  // Override to show close/X icon
  getLeftContent() {
    return `
      <button id="btn-close" style="background: none; border: none; padding: 0; cursor: default; display: flex;">
        <img src="assets/Images/Buttons/Close_2x.png" style="width: 40px; height: 40px; object-fit: contain;" />
      </button>`;
  }

  setupEvents() {
    super.setupEvents();
    // Close current scene and return to selector
    const c = this.querySelector('#btn-close');
    if(c) c.onclick = () => this.dispatchEvent(new CustomEvent('sm-switch-scene', { 
      detail: { scene: "novel-selector" }, bubbles: true, composed: true 
    }));
  }
}
customElements.define('closing-header', ClosingHeader);