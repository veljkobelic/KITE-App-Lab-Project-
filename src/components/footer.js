export class Footer extends HTMLElement {
  constructor() {
    super();
    this.btnStyle = "background:none; border:none; padding:0; cursor:default; display:flex; flex-direction:column; align-items:center; gap:12px; outline:none; transition: all 0.2s; user-select:none; opacity:0.5; -webkit-tap-highlight-color:transparent;";
    this.imgStyle = "width:60px; height:60px; object-fit:contain; pointer-events:none; -webkit-user-drag:none;";
  }

  connectedCallback() {
    Object.assign(this.style, {
      display: 'block', width: '1000px', position: 'absolute', bottom: '0', left: '0', zIndex: '50',
    });
    this.render();
    this.setupEvents();
    this.setActive(this.querySelector('#foot-start'));
  }

  setActive(btn) {
    this.querySelectorAll('button').forEach(b => b.style.opacity = "0.5");
    btn.style.opacity = "1";
  }

  render() {
    this.innerHTML = `
      <footer style="width:1000px; height: 200px; background-color:#0B1A2D; display:flex; align-items:center; box-sizing:border-box;">
        <div style="display:flex; justify-content:space-between; align-items:center; width:100%; padding: 0 60px;">
          
          <button id="foot-start" style="${this.btnStyle}">
            <img src="assets/Images/Buttons/home.png" style="${this.imgStyle}" />
            <span style="color:white; font-size:22px; font-family:sans-serif;">Start</span>
          </button>

          <button id="foot-archive" style="${this.btnStyle}">
            <img src="assets/Images/Buttons/archive.png" style="${this.imgStyle}" />
            <span style="color:white; font-size:22px; font-family:sans-serif;">Archiv</span>
          </button>

          <button id="foot-bookmark" style="${this.btnStyle}">
            <img src="assets/Images/Buttons/bookmark.png" style="${this.imgStyle}" />
            <span style="color:white; font-size:22px; font-family:sans-serif;">Gemerkt</span>
          </button>

          <button id="foot-links" style="${this.btnStyle}">
            <img src="assets/Images/Buttons/weblinks.png" style="${this.imgStyle}" />
            <span style="color:white; font-size:22px; font-family:sans-serif;">Links</span>
          </button>

          <button id="foot-knowledge" style="${this.btnStyle}">
            <img src="assets/Images/Buttons/knowledge.png" style="${this.imgStyle}" />
            <span style="color:white; font-size:22px; font-family:sans-serif;">Wissen</span>
          </button>

        </div>
      </footer>`;
  }

  setupEvents() {
    this.querySelectorAll('button').forEach(btn => {
      btn.onclick = () => {
        this.setActive(btn);
        console.log("Nav to: " + btn.id);
      };
    });
  }
}

customElements.define('main-footer', Footer);