import { BaseHeader } from './base-header.js';

export class ClosingHeader extends BaseHeader {
  // Override to show close/X icon
  getLeftContent() {
    return `
      <button id="btn-close" 
              style="background: none; border: none; padding: 0; cursor: default; display: flex; outline: none;"
              onmousedown="this.style.opacity='0.7'" 
              onmouseup="this.style.opacity='1'" 
              onmouseleave="this.style.opacity='1'">
        <img src="assets/Images/Buttons/Close_2x.png" style="width: 55px; height: 55px; object-fit: contain; pointer-events: none; -webkit-user-drag: none;" />
      </button>`;
  }

  setupEvents() {
    super.setupEvents();
    // Close current scene and return to selector
    const c = this.querySelector('#btn-close');
    if(c) {
      c.onclick = () => this.dispatchEvent(new CustomEvent('sm-switch-scene', { 
        detail: { scene: "novel-selector" }, bubbles: true, composed: true 
      }));
    }
  }
}
customElements.define('closing-header', ClosingHeader);