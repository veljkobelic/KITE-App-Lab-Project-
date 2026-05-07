
import "./dialogue-list-component/dialogue-list-component.js";
import {CharacterBox} from "./character-box-component/character-box-component.js";
import { InteractiveObjects } from "./interactive-objects-component.js";
import "../../shared-components/headers/back-header.js";
import "../../shared-components/headers/base-header.js";
import "./continue-pop-up-component.js"
import"./pause-pop-up-component.js";

class NovelScene extends HTMLElement {

  novel = {};
  currentEvent = {};
  currentChoices = [];

  dialogueList;
  pausePopUp;

  connectedCallback() {
    this.novel = this.args['novel']
    let flag = this.args['needBaseHeader'];
    
    //Adding Styling
    this.classList.add("flex", "flex-col", "items-center", "justify-center", "w-full", "h-full", "bg-blue-50/30", "font-sans", "overflow-hidden", "relative");

    //EventListener Setup
    this.addEventListener("user-confirmation", (event) => { this.userConfirmation(event)});

    this.dialogueList = document.createElement("dialogue-list");
    this.pausePopUp = document.createElement("pause-pop-up");
    this.pausePopUp.novel = this.novel;
    this.appendChild(this.pausePopUp);

    let events = this.novel['novelEvents'];
    this.currentEvent = events[0];

    if(flag) {
      const header = document.createElement("base-header");
      this.prepend(header);
    } else {
      const header = document.createElement("back-header");
      header.addEventListener('sm-back', (e) => {
        e.preventDefault(); 
        e.stopPropagation();
        this.pausePopUp.togglePauseMenu(true);
      });
      this.prepend(header);
    }

    let background = this.createBackground();
    this.appendChild(background);

    background.appendChild(InteractiveObjects.create(this.novel['interactiveObjects']));
    background.appendChild(this.dialogueList);

    this.continuePopUp = document.createElement("continue-pop-up");
    this.continuePopUp.novel = this.novel;
    this.continuePopUp.novelScene = this;
    this.appendChild(this.continuePopUp);
    
  }

  createBackground() {
    const backgroundImage = new Image();
    backgroundImage.src = 'assets/Images/Background/' + this.novel['name'] + '_BG.png';
    const background = document.createElement('div');
    background.style.backgroundImage = 'url(' + backgroundImage.src + ')';
    background.id = 'background';
    background.classList.add("pointer-events-auto", "bg-[length:100%_100%]", "bg-no-repeat", "bg-center", "flex-1", "w-full", "flex", "flex-col", "justify-start", "overflow-hidden", "relative", "z-0");
    return background;
  }

  async resolveCurrentEvent() {
    let allCharacters = Array.from(this.querySelectorAll('character-box'));
    let character = this.querySelector(`#character-${this.currentEvent['character']}`)
    allCharacters.filter(c => c != character || this.currentEvent['eventType'] != 4).forEach(c => c.setSpeakingState(false));
    if(character) character.updateCharacterExpression(this.currentEvent['expressionType']);
    switch(this.currentEvent['eventType']) {
      case 1: //Set Background Event

        // This case does not exist
        break;

      case 2: //Character Join Event
        console.log("Character Join Event");
        await this.addCharacter();
        break;
      case 3: //Character Exit Event

        console.log("Character Exit Event");
        break;

      case 4: //Show Message Event
        if(character) character.setSpeakingState(true);
        await this.dialogueList.showMessage(this.currentEvent['text'], false,  this.currentEvent['character']);
        break;
      case 5: //Add Choice Event
        this.currentChoices.push(this.currentEvent);
        break;
      case 6: //Show Choices Event
        await this.dialogueList.showChoices(this.currentChoices);
        return;
      case 7: //End Novel Event

        // This case does not exist
        break;

      case 8: //Play Sound Event

        // This case does not exist
        break;

      case 9: //Play Animation Event

        // This case does not exist
        break;

      case 10: //Gpt Promt Event
        console.log("GPT Promt Event");
        await new Promise(r => setTimeout(r, 4000));
        this.dispatchEvent(new CustomEvent("sm-switch-scene", {
          detail: {
            scene : "novel-selector"
          },
          bubbles : true
        }));
        return;

      case 11: //Save Persistent Event

        console.log("Save Persistent Event");
        break;

      case 12: //Mark Bias Event

        // This case does not exist

      case 13: //Save Variable Event

        // This case does not exist

      case 14: //Add Feedback Event

        // This case does not exist
      
      case 16: //???

      default:
        console.log(`Unknown event with Id ${this.currentEvent['id']}`);
    }
    this.nextNovel();
    await this.resolveCurrentEvent();
  }


  async userConfirmation(choice) {
    // Only accept user Confirmation, if the current event is 
    if(this.currentEvent['eventType'] != 6) {
      console.log(`Invalid State --- novel-scene.userConfirmation ${this.currentEvent['eventType']}`);
      return;
    }
    
    console.log(this.currentChoices);
    console.log(choice);
    this.switchTo(this.currentChoices[choice['detail']['choiceIndex']]['onChoice']);
    
    this.currentChoices = [];
    await this.resolveCurrentEvent();

  }

  
  nextNovel() {
    this.switchTo(this.currentEvent['nextId']);
  }

  switchTo(id) {
    let events = this.novel['novelEvents'];
    for(let i = 0; i < events.length; i++) {
      if(events[i]['id'] === id) {
        this.currentEvent = events[i];
        return true;
      }
    }
    return false;
  }
  
  async addCharacter() {
    if(this.currentEvent['eventType'] != 2) throw "Invalid Event Type"
    let characterBox = await CharacterBox.create(this.novel['name'], this.currentEvent['character']);
    this.querySelector('#background').appendChild(characterBox);
  }

}

customElements.define("novel-scene", NovelScene);
