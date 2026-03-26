class NovelScene extends HTMLElement {
  
  constructor() {
    super();
  }

  currentNovel = {};
  currentEvent = {};
  currentChoices = [];

  scrollingDisplay;

  async connectedCallback() {

    this.addEventListener("user-confirmation", (event) => { this.userConfirmation(event)});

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
        console.log(this.currentEvent['text']);
        this.resolveCurrentEvent();
      case 5: //Add Choice Event
        this.currentChoices.push(this.currentEvent['onChoice']);
        this.resolveCurrentEvent();
      case 6: //Show Choices Event
        this.scrollingDisplay.showChoices();
        console.log(this.currentChoices);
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
        break;

      case 12: //Mark Bias Event

        // This case does not exist

      case 13: //Save Variable Event

        // This case does not exist

      case 14: //Add Feedback Event

        // This case does not exist
      
      case 16: //???

      default:
        console.log("Unknown event with Id");
    }
  }

  nextNovel() {
    let events = this.currentNovel['novelEvents'];
    for(let i = 0; i < events.length; i++) {
      if(events[i]['id'] === this.currentEvent['nextId']) {
        this.currentEvent = events[i];
        return true;
      }
    }
    return false;
  }

  userConfirmation(choice) {
    // Only accept user Confirmation, if the current event is 
    if(this.currentEvent['event-type'] != 6) {
      console.log("Invalid State --- novel-scene.userConfirmation");
      return;
    }
    this.currentEvent = this.currentNovel['novelEvents'].currentChoices[choice];
    
    this.resolveCurrentEvent();

    this.currentChoices = [];

  }
}

customElements.define("novel-scene", NovelScene);

