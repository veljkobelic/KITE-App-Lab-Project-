class SceneManager extends HTMLElement {
  
  constructor() {
    super();
  }

  connectedCallback() {
    console.log("Added New Example Component");


    this.addEventListener("sm-switch-scene", (event) => { switch_scene(event)});
    this.addEventListener("sm-clear-scene", (event) => { clear_scene(event)});



    function switch_scene(event) {
      if (event.detail && event.detail.scene instanceof HTMLElement) {
        this.replaceChildren(event.detail.scene);
      }
    }

    function clear_scene() {
      this.replaceChildren();
    }
  }
}

customElements.define("scene-manager", SceneManager);
