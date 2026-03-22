class ExampleComponent extends HTMLButtonElement {
  
  constructor() {
    super();
  }

  connectedCallback() {
    console.log("Added New Example Component");
    this.textContent = "Example Component"
    this.addEventListener("click", (event) => {
      console.log("Registered CLick for Example Component");

      const textBox = document.createElement("input");
      textBox.type = "text";
      textBox.value = "Example Text";
      textBox.className = "p-2 border border-gray-400 rounded";
      
      let sm = document.querySelector("scene-manager");
      sm.dispatchEvent(new CustomEvent("sm-switch-scene", {
        detail: {
          scene : textBox
        }
      }));
      
    });
  }
}

customElements.define("example-component", ExampleComponent, {extends:"button"});
