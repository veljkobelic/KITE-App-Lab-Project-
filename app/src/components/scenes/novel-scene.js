import "../dialogue-list.js"
import "../headers/back-header.js"

class NovelScene extends HTMLElement {
  
  constructor() {
    super();
    this.dialogueList = document.createElement("dialogue-list");
    this.dialogueList.classList.add("h-1/2", "shrink-0", "flex", "flex-col", "w-full", "overflow-hidden");
  }

  novel = {};
  currentEvent = {};
  currentChoices = [];

  dialogueList;

  connectedCallback() {
    this.novel = this.args['novel']
    
    //Event Setup
    this.addEventListener("user-confirmation", (event) => { this.userConfirmation(event)});

    this.classList.add("flex", "flex-col", "items-center", "justify-center", "w-full", "h-full", "bg-blue-50/30", "font-sans", "overflow-hidden");

    console.log(this.dialogueList);

    console.log(this.novel);

    let events = this.novel['novelEvents'];
    this.currentEvent = events[0];

    const header = document.createElement("back-header");
    header.addEventListener('click', (e) => {
        e.preventDefault(); 
        e.stopPropagation();
        this.togglePauseMenu(true);
    });
    this.prepend(header);

    this.createBackground();

    document.getElementById('#background').appendChild(this.dialogueList);

    this.createPauseMenu();

    this.resolveCurrentEvent();
  }

  createBackground() {
    const backgroundImageFileName = this.novel['name'] + '_BG.png';
    const backgroundImage = new Image();
    backgroundImage.src = 'assets/Images/Background/' + backgroundImageFileName;
    const background = document.createElement('div');
    background.style.backgroundImage = 'url(' + backgroundImage.src + ')';
    background.id = '#background';
    background.classList.add("pointer-events-auto", "bg-[length:100%_100%]", "bg-no-repeat", "bg-center", "flex-1", "w-full", "flex", "flex-col", "justify-start", "overflow-hidden");
    this.appendChild(background);
  }

  async resolveCurrentEvent() {
    switch(this.currentEvent['eventType']) {
      case 1: //Set Background Event

        // This case does not exist
        break;

      case 2: //Character Join Event
        console.log("Character Join Event");
        break;
      case 3: //Character Exit Event

        console.log("Character Exit Event");
        break;

      case 4: //Show Message Event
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

  createPauseMenu() {
    // Das Haupt-Overlay (verdunkelt den Hintergrund und fängt Klicks ab)
    this.classList.add('relative');
    this.pauseOverlay = document.createElement('div');
    
    this.pauseOverlay.className = "absolute inset-0 bg-black/60 backdrop-blur-sm z-[100] hidden flex-col items-center justify-center p-[2cqw] transition-opacity duration-300";

    const modal = document.createElement('div');
    modal.className = "text-white rounded-[1.2cqw] p-[2.4cqw] w-[90%] flex flex-col gap-[2.4cqw] font-sans";
    modal.style.backgroundColor = this.novel['novelColor'];

    // Titel
    const title = document.createElement('h2');
    title.innerText = "Was möchtest du tun?";
    title.className = "text-[1.8cqw] font-bold mb-[0.8cqw]";
    modal.appendChild(title);

    // Die Beschreibungstexte
    const descriptions = [
        { label: "Weiterspielen:", text: " Die Story fortsetzen." },
        { label: "Pausieren:", text: " Später an dieser Stelle weitermachen." },
        { label: "Abbrechen:", text: " Die Story ohne Speicherung abbrechen." },
        { label: "Abschließen:", text: " Die Story hier beenden und als abgeschlossen werten." }
    ];

    const descContainer = document.createElement('div');
    descContainer.className = "flex flex-col gap-[1.6cqw] text-[1.4cqw] leading-relaxed";
    descriptions.forEach(desc => {
        const p = document.createElement('p');
        p.innerHTML = `<span class="font-bold">${desc.label}</span>${desc.text}`;
        descContainer.appendChild(p);
    });
    modal.appendChild(descContainer);

    // Das 2x2 Button-Grid
    const btnContainer = document.createElement('div');
    btnContainer.className = "grid grid-cols-2 gap-[1.2cqw] mt-[1.6cqw]";

    // Hilfsfunktion zur Generierung der Buttons (verhindert Code-Duplikation)
    const createBtn = (text, isPrimary, onClickAction) => {
        const btn = document.createElement('button');
        btn.innerText = text;
        // isPrimary steuert das Design (Weißer Hintergrund vs. Transparenter Hintergrund mit Rand)
        if (isPrimary) {
            // Weißer Button mit farbigem Text
            btn.className = "py-[1.2cqw] px-[0.8cqw] rounded-[0.4cqw] font-bold text-[1.2cqw] text-center uppercase border-[0.3cqw] bg-white";
            btn.style.color = this.novel['novelColor'];
        } else {
            // Transparenter Button mit weißem Rand und Text
            btn.className = "py-[1.2cqw] px-[0.8cqw] rounded-[0.4cqw] font-bold text-[1.2cqw] text-center uppercase border-[0.3cqw] text-white border-white bg-transparent";
        }
        btn.addEventListener('click', onClickAction);
        return btn;
    };

    // Routing und Logik der Buttons anbinden
    btnContainer.appendChild(createBtn("Weiterspielen", true, () => this.togglePauseMenu(false)));
    btnContainer.appendChild(createBtn("Pausieren", false, () => console.log("Logik für Pausieren fehlt noch")));
    btnContainer.appendChild(createBtn("Abbrechen", false, () => 
      this.dispatchEvent(new CustomEvent("sm-switch-scene", {
          detail: {
            scene : "novel-selector"
          },
          bubbles : true}))));
    btnContainer.appendChild(createBtn("Abschließen", false, () => 
      this.dispatchEvent(new CustomEvent("sm-switch-scene", {
          detail: {
            scene : "novel-selector"
          },
          bubbles : true}))));

    modal.appendChild(btnContainer);
    this.pauseOverlay.appendChild(modal);

    // Das Overlay als letztes Element in die Web Component einhängen
    this.appendChild(this.pauseOverlay);
  }

  togglePauseMenu(show) {
    if (show) {
      // Menü anzeigen
      this.pauseOverlay.classList.remove('hidden');
      this.pauseOverlay.classList.add('flex');
    } else {
      // Menü verstecken
      this.pauseOverlay.classList.add('hidden');
      this.pauseOverlay.classList.remove('flex');
    }
  }

}



customElements.define("novel-scene", NovelScene);

