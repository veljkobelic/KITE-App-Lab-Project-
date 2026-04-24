import "./scene-manager.js";

class SpaMain extends HTMLElement {
  
  constructor() {
    super();
  }

  connectedCallback() {

    this.classList.add("spa-main-style", "bg_blue_ud", "overflow-hidden", "@container", "select-none");
      
    //const smc = this.querySelector('#scene_manager_container');

    const sceneManager = document.createElement("scene-manager");
    //smc.appendChild(sceneManager);
    this.appendChild(sceneManager);
  }
}

customElements.define("spa-main", SpaMain);
