class StartScene extends HTMLElement {
  
  constructor() {
    super();
  }

  connectedCallback() {
    console.log("Starting");
    this.dispatchEvent(new CustomEvent("sm-switch-scene", {
      detail: {
        scene : "novel-selector"
      },
      bubbles : true
    }));
  }
}

customElements.define("start-scene", StartScene);
