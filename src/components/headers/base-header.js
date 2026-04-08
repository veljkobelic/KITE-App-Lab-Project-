export class BaseHeader extends HTMLElement {
  connectedCallback() {
    // Set component layout styles for SVG environment
    Object.assign(this.style, {
      display: 'block',
      width: '1000px',
      position: 'absolute',
      top: '0',
      left: '0',
      zIndex: '50'
    });
    this.render();
    this.setupEvents();
  }

  // Placeholder for specific left-side content (override in child classes)
  getLeftContent() { return `<div></div>`; }

  render() {
    this.innerHTML = `
      <header style="width: 1000px; background-color: #0B1A2D; color: white; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <div style="display: flex; align-items: center; padding: 20px 30px; width: 1000px; box-sizing: border-box;">
          
          <div style="display: flex; align-items: center;">
            ${this.getLeftContent()}
          </div>

          <div style="display: flex; align-items: center; gap: 30px; margin-left: auto;">
            <button id="btn-legal" style="background: none; border: none; padding: 0; cursor: default; display: flex;">
              <img src="assets/Images/IconsAndLogos/Icon_Legal_Small.png" style="width: 40px; height: 40px; object-fit: contain;" />
            </button>
            <button id="btn-settings" style="background: none; border: none; padding: 0; cursor: default; display: flex;">
              <img src="assets/Images/Buttons/settings.png" style="width: 40px; height: 40px; object-fit: contain;" />
            </button>
          </div>

        </div>
      </header>
    `;
  }

  setupEvents() {
    // Basic event listeners for shared header buttons
    const l = this.querySelector('#btn-legal'), s = this.querySelector('#btn-settings');
    if(l) l.onclick = () => console.log("Legal Clicked");
    if(s) s.onclick = () => console.log("Settings Clicked");
  }
}
customElements.define('base-header', BaseHeader);