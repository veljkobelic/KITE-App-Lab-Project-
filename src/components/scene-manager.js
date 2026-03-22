class SceneManager extends HTMLElement {
  
  constructor() {
    super();
  }

  connectedCallback() {
    const sceneManager = document.createElement("button", {is: "example-component"});
    this.appendChild(sceneManager);

    console.log("Added New Scene Manager");


    this.addEventListener("sm-switch-scene", (event) => { this.switch_scene(event)});
    this.addEventListener("sm-clear-scene", (event) => { this.clear_scene(event)});

  }

  switch_scene(event) {
    console.log("Registered switch_scene event");
    if (event.detail && event.detail.scene instanceof HTMLElement) {
      this.replaceChildren(event.detail.scene);
    }
  }

  clear_scene(event) {
    console.log("Registered clear_scene event");
    this.replaceChildren();
  }
  
}

customElements.define("scene-manager", SceneManager);
