import "../dummy-scrolling-display.js"

class NovelScene extends HTMLElement {
  
  constructor() {
    super();
    this.scrollingDisplay = document.createElement("scrolling-display");
  }

  currentNovel = {};
  currentEvent = {};
  currentChoices = [];

  scrollingDisplay;

  async connectedCallback() {
    
    //Event Setup
    this.addEventListener("user-confirmation", (event) => { this.userConfirmation(event)});

    this.appendChild(this.scrollingDisplay);

    console.log(this.scrollingDisplay);

    let response = await fetch("../../assets/novels.json");
    let data = await response.json();
    let novels = data['visualNovels'];
    this.novels = novels;

    console.log(this.novels);
    console.log(typeof this.novels);

    this.currentNovel = novels[0];
    let events = this.currentNovel['novelEvents'];
    this.currentEvent = events[0];

    this.resolveCurrentEvent();
  }

  resolveCurrentEvent() {
    switch(this.currentEvent['eventType']) {
      case 1: //Set Background Event

        // This case does not exist
        break;

      case 2: //Character Join Event
        this.nextNovel();
        this.resolveCurrentEvent();
        break;
      case 3: //Character Exit Event

        break;

      case 4: //Show Message Event
        this.scrollingDisplay.showMessage(this.currentEvent['text']);
        this.nextNovel();
        this.resolveCurrentEvent();
        break;
      case 5: //Add Choice Event
        this.currentChoices.push(this.currentEvent);
        this.nextNovel();
        this.resolveCurrentEvent();
        break;
      case 6: //Show Choices Event
        this.scrollingDisplay.showChoices(this.currentChoices);
        break;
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
        break;

      case 11: //Save Persistent Event

        console.log("Save Persistent Event");
        const sm = document.querySelector('scene-manager');
        sm.dispatchEvent(new CustomEvent("sm-switch-scene", {
          detail: {
            scene : "novel-selector"
          }
        }));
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
  }


  userConfirmation(choice) {
    // Only accept user Confirmation, if the current event is 
    if(this.currentEvent['eventType'] != 6) {
      console.log(`Invalid State --- novel-scene.userConfirmation ${this.currentEvent['eventType']}`);
      return;
    }
    
    console.log(this.currentChoices);
    console.log(choice);
    this.switchTo(this.currentChoices[choice['detail']]['onChoice']);
    
    this.currentChoices = [];
    this.resolveCurrentEvent();

  }

  
  nextNovel() {
    this.switchTo(this.currentEvent['nextId']);
  }

  switchTo(id) {
    let events = this.currentNovel['novelEvents'];
    for(let i = 0; i < events.length; i++) {
      if(events[i]['id'] === id) {
        this.currentEvent = events[i];
        return true;
      }
    }
    return false;
  }
}

customElements.define("novel-scene", NovelScene);

