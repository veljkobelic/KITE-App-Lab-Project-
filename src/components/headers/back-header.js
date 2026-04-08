import { BaseHeader } from './base-header.js';

export class BackHeader extends BaseHeader {
  // Override to show back arrow and label
  getLeftContent() {
    return `
      <button id="btn-back" style="display: flex; align-items: center; gap: 15px; background: none; border: none; color: white; padding: 0; cursor: default;">
        <img style="width: 40px; height: 40px; object-fit: contain;" src="assets/Images/DropDown/Arrow_Left.png" />
        <span style="font-size: 24px; font-family: sans-serif; letter-spacing: 0.025em;">Zurück</span>
      </button>`;
  }

  setupEvents() {
    super.setupEvents();
    // Navigate back to the novel selector
    const b = this.querySelector('#btn-back');
    if(b) b.onclick = () => this.dispatchEvent(new CustomEvent("sm-switch-scene", { 
      detail: { scene: "novel-selector" }, bubbles: true, composed: true 
    }));
  }
}
customElements.define('back-header', BackHeader);