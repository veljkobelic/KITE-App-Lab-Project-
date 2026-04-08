import { BaseHeader } from './base-header.js';

export class NavigationHeader extends BaseHeader {
  // Override to show hamburger menu icon
  getLeftContent() {
    return `
      <button id="btn-nav" style="background: none; border: none; padding: 0; cursor: default; display: flex;">
        <img src="assets/Images/Buttons/burger_menu_4x.png" style="width: 40px; height: 40px; object-fit: contain;" />
      </button>`;
  }

  setupEvents() {
    super.setupEvents();
    // Open main menu scene
    const n = this.querySelector('#btn-nav');
    if(n) n.onclick = () => this.dispatchEvent(new CustomEvent('sm-switch-scene', { 
      detail: { scene: "main-menu" }, bubbles: true, composed: true 
    }));
  }
}
customElements.define('navigation-header', NavigationHeader);