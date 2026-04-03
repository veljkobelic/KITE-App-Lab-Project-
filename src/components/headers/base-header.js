export class BaseHeader extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    // header is on top 
    this.classList.add('block', 'w-full', 'fixed', 'top-0', 'left-0', 'z-50');
    this.render();
    this.setupEvents();
  }

  // placeholder 
  getLeftContent() {
    return `<div></div>`;
  }

  render() {
    // defining design equally for every header
    this.innerHTML = `
      <header class="flex items-center justify-between px-8 py-5 bg-[#0d264f] text-white shadow-md">
        
        <div class="flex items-center h-full">
          ${this.getLeftContent()}
        </div>

        <div class="flex items-center gap-6">
          <button id="btn-legal" class="w-10 h-10 text-white cursor-pointer hover:scale-110 transition-transform flex items-center justify-center">
            <img src="assets/Images/IconsAndLogos/Icon_Legal_Small.png" class="w-10 h-10" />
          </button>
          <button id="btn-settings" class="w-10 h-10 text-white cursor-pointer hover:scale-110 transition-transform flex items-center justify-center">
            <img src="assets/Images/Buttons/settings.png" class="w-10 h-10" />
          </button>
        </div>
      </header>
    `;
  }

  setupEvents() {

    // For legal and settings to build in later
    this.querySelector('#btn-legal').onclick = () => console.log("Legal Click (Base)");
    this.querySelector('#btn-settings').onclick = () => console.log("Settings Click (Base)");
  }
}