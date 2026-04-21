import "./scenes/start-scene.js";
import "./scenes/novel-scene.js";
import "./scenes/novel-selector.js";
import "./scenes/novel-selector-sidebar.js";
import "./scenes/legal_information/legal-information-scene.js";
import "./scenes/legal_information/dataprivacy-scene.js";
import "./scenes/legal_information/imprint-scene.js";
import "./scenes/legal_information/tos-scene.js";

// Fills the app frame so scenes can use flex + min-h-0 scroll areas and a bottom footer. 
function prepareSceneElement(el) {
  el.classList.add("block", "h-full", "min-h-0");
  return el;
}

class SceneManager extends HTMLElement {
  
  constructor() {
    super();
    this.sceneHistory = []; // Initialize scene history stack
  }

  connectedCallback() {
    console.log("Added New Scene Manager");

    this.classList.add("block", "h-full", "w-full", "min-h-0");

    this.addEventListener("sm-switch-scene", (event) => { this.switch_scene(event)});
    this.addEventListener("sm-clear-scene", (event) => { this.clear_scene(event)});
    this.addEventListener("sm-back", () => { this.switch_to_last_scene() });

    const startScene = prepareSceneElement(document.createElement("start-scene"));
    this.appendChild(startScene);
    
    // Add initial scene to history (last item is always the current scene)
    this.sceneHistory.push({ scene: "start-scene", args: null }); 
  }

  switch_scene(event) {
    const sceneName = event.detail?.scene;
    console.log(`Registered switch_scene event: Switching to "${sceneName}"`);

    if (event.detail && typeof event.detail.scene === 'string') {
      const newScene = prepareSceneElement(document.createElement(event.detail.scene));
      newScene.args = event.detail.args;

      // Push the new scene to the history stack
      this.sceneHistory.push({ scene: sceneName, args: event.detail?.args });

      this.replaceChildren(newScene);
    }
  }
  
  clear_scene(event) {
    console.log("Registered clear_scene event");
    // Remove all current scenes and reset history
    this.replaceChildren();
    this.sceneHistory = []; 
  }

  switch_to_last_scene() {
    if (this.sceneHistory.length > 1) {
      // Remove current scene from the stack
      this.sceneHistory.pop(); 
      
       // Create and load the previous scene
      const lastSceneData = this.sceneHistory[this.sceneHistory.length - 1]; 
      const newScene = prepareSceneElement(document.createElement(lastSceneData.scene.toLowerCase()));
      newScene.args = lastSceneData.args;
      this.replaceChildren(newScene);
      
    } else {
      console.log("No previous scenes to switch to.");
    }
  }
}

customElements.define("scene-manager", SceneManager);
