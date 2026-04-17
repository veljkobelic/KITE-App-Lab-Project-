export class Footer extends HTMLElement {
  constructor() {
    super();
    this.btnClass = "bg-transparent border-none p-0 flex flex-col items-center gap-3 outline-none transition-all duration-200 select-none opacity-50";
    this.imgClass = "w-15 h-15 object-contain pointer-events-none";
  }

  connectedCallback() {
    this.classList.add('block', 'w-full', 'max-w-[1000px]', 'h-48', 'absolute', 'bottom-0', 'left-0', 'z-50');
    
    this.render();
    this.setupEvents();
    this.setActive(this.querySelector('#foot-start'));
  }

  setActive(btn) {
    this.querySelectorAll('button').forEach(b => {
      b.classList.remove('opacity-100');
      b.classList.add('opacity-50');
    });
    btn.classList.remove('opacity-50');
    btn.classList.add('opacity-100');
  }

  render() {
    this.innerHTML = `
      <footer class="w-full h-full bg-[#0B1A2D] flex items-center box-border border-t border-white/10">
        <div class="flex justify-between items-center w-full px-15">
          
          <button id="foot-start" class="${this.btnClass}">
            <img src="assets/Images/Buttons/home.png" class="${this.imgClass}" />
            <span class="text-white text-xl font-sans">Start</span>
          </button>

          <button id="foot-archive" class="${this.btnClass}">
            <img src="assets/Images/Buttons/archive.png" class="${this.imgClass}" />
            <span class="text-white text-xl font-sans">Archiv</span>
          </button>

          <button id="foot-bookmark" class="${this.btnClass}">
            <img src="assets/Images/Buttons/bookmark.png" class="${this.imgClass}" />
            <span class="text-white text-xl font-sans">Gemerkt</span>
          </button>

          <button id="foot-links" class="${this.btnClass}">
            <img src="assets/Images/Buttons/weblinks.png" class="${this.imgClass}" />
            <span class="text-white text-xl font-sans">Links</span>
          </button>

          <button id="foot-knowledge" class="${this.btnClass}">
            <img src="assets/Images/Buttons/knowledge.png" class="${this.imgClass}" />
            <span class="text-white text-xl font-sans">Wissen</span>
          </button>

        </div>
      </footer>`;
  }

  setupEvents() {
    this.onclick = (e) => e.stopPropagation();
    this.onmousedown = (e) => e.stopPropagation();

    this.querySelectorAll('button').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        this.setActive(btn);
      };
    });
  }
}

customElements.define('main-footer', Footer);