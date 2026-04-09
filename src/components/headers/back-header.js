import { BaseHeader } from './base-header.js';

export class BackHeader extends BaseHeader {

  getLeftContent() {
    return `
      <button id="btn-back" 
              style="display: flex; align-items: center; gap: 15px; background: none; border: none; color: white; padding: 0; cursor: default; outline: none;"
              onmousedown="this.style.opacity='0.7'" 
              onmouseup="this.style.opacity='1'" 
              onmouseleave="this.style.opacity='1'">
        <img src="assets/Images/DropDown/Arrow_Left.png" style="width: 55px; height: 55px; object-fit: contain; pointer-events: none; -webkit-user-drag: none;" />
        <span style="font-size: 24px; font-family: sans-serif; letter-spacing: 0.025em;">Zurück</span>
      </button>`;
  }

  setupEvents() {
    super.setupEvents();
    const b = this.querySelector('#btn-back');
    if(b) {
      b.onclick = () => {
        this.dispatchEvent(new CustomEvent("sm-back", {
          bubbles: true,
          composed: true
        }));
      };
    }
  }
}
customElements.define('back-header', BackHeader);