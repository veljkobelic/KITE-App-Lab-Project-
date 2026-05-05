import { pathFinding } from "./services/path-finding-service.js";
import { characterInfoLoader } from "./services/character-info-loader-service.js";
import { addElements } from "./services/add-elements-service.js";
import { AnimationHandler } from "./services/animation-handler.js";

export class CharacterBox extends HTMLElement {
  
  novelName;
  characterId;
  characterInfo;
  animationHandler;

  static async create(novelName, characterId) {
    const newCharacterBox = document.createElement('character-box');
    newCharacterBox.novelName = novelName;
    newCharacterBox.characterId = characterId;
    await newCharacterBox.load();
    return newCharacterBox
  }

  connectedCallback() {
    this.classList.add("absolute", "w-[75cqw]", "grid", "grid-cols-1", "grid-rows-1", "z-30", "origin-[50%_20%]");
    this.setCharacterPosition();
  }

  disconnectedCallback() {
    this.animationHandler.setBlinkingState(false);
  }

  async load() {
    console.log("Load");
    this.id = `character-${this.characterId}`
    this.characterInfo = await characterInfoLoader(this.novelName, this.characterId);
    console.log(this.characterInfo);

    await addElements(this, this.characterInfo);

    this.animationHandler = new AnimationHandler(this);
  }

  setCharacterPosition() {
    this.style.left = `${this.characterInfo["positionX"]}cqw`;
    this.style.top = `${this.characterInfo["positionY"]}cqw`;
    this.style.rotate = "0deg";
  }

  
  updateCharacterExpression(expressionId) {
    this.animationHandler.updateCharacterExpression(expressionId);
  }

  setSpeakingState(value) {
    this.animationHandler.setSpeakingState(value);
  }

}

customElements.define("character-box", CharacterBox);