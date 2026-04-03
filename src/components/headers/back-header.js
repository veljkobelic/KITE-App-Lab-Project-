import { BaseHeader } from './base-header.js';

export class BackHeader extends BaseHeader {
  getLeftContent() {
    return `
      <button id="btn-back" class="flex items-center gap-4 text-white cursor-pointer hover:scale-110 transition-transform ml-8">
        <img class="w-10 h-10 shrink-0" src="assets/Images/DropDown/Arrow_Left.png" />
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