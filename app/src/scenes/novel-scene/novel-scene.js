
import { DialogueList } from "./dialogue-list-component/dialogue-list-component.js";
import { CharacterBox } from "./character-box-component/character-box-component.js";
import { InteractiveObjects } from "./interactive-objects-component.js";
import "../../shared-components/headers/back-header.js";
import "../../shared-components/headers/base-header.js";
import { PersonPopUp } from "../../shared-components/person-popup-component.js";
import { EventResolver } from "./event-resolver-component.js";
import { attachDialogueSkipOnOutsideClick } from "./dialogue-list-component/dialogue-skip-service.js";

class NovelScene extends HTMLElement {

  novel = {};

  eventResolver;
  background;
  dialogueList;
  pausePopUp;
  continuePopUp;

  connectedCallback() {
    this.novel = this.args['novel']
    let flag = this.args['needBaseHeader'];
    
    //Adding Styling
    this.classList.add("flex", "flex-col", "items-center", "justify-center", "w-full", "h-full", "bg-blue-50/30", "font-sans", "overflow-hidden", "relative");

    //EventListener Setup
    this.addEventListener("user-confirmation", (event) => { this.eventResolver.userConfirmation(event)});
    this.addEventListener("add-character", (event) => {this.addCharacter(event.detail.characterId)});
    this.addEventListener("resolve-event", (event) => {this.eventResolver.resolveCurrentEvent()});

    //Create Child Elements
    this.createBackground();
    this.dialogueList = DialogueList.create();
    this.eventResolver = EventResolver.create(this.novel['novelEvents'], this.dialogueList);
    this.pausePopUp = this.createPausePopUp();
    
    const header = document.createElement(flag ? "base-header" : "back-header");
    if(!flag) {
      header.addEventListener('sm-back', (e) => {
        e.preventDefault(); 
        e.stopPropagation();
        this.pausePopUp.toggle(true);
      });
    }

    // Add ChildElements to DOM
    this.appendChild(this.eventResolver);
    this.appendChild(header);
    this.appendChild(this.background);
    this.background.appendChild(InteractiveObjects.create(this.novel['interactiveObjects']));
    this.background.appendChild(this.dialogueList);

    this.appendChild(this.pausePopUp);
    if (this.novel["disablePauseMenu"] !== true) {
      this.continuePopUp = this.createContinuePopUp();
      this.appendChild(this.continuePopUp);
      this.initContinuePopUp();
    } else {
      this.resolveEvent();
    }

    attachDialogueSkipOnOutsideClick(this.background, this.dialogueList);
  }

  // Create the pause pop-up
  createPausePopUp() {
    const popUp = PersonPopUp.create();
    const isIntro = this.novel["disablePauseMenu"] === true;

    const descriptions = [
      { label: "Weiterspielen:", text: " Die Story fortsetzen." },
    ];
    if (!isIntro) {
      descriptions.push({ label: "Pausieren:", text: " Später an dieser Stelle weitermachen." });
    }
    descriptions.push({ label: "Abbrechen:", text: " Die Story ohne Speicherung abbrechen." });
    if (!isIntro) {
      descriptions.push({ label: "Abschließen:", text: " Die Story hier beenden und als abgeschlossen werten." });
    }

    const buttons = [
      { text: "WEITERSPIELEN", isPrimary: true, onClick: () => popUp.toggle(false) },
    ];
    if (!isIntro) {
      buttons.push({ text: "PAUSIEREN", isPrimary: false, onClick: () => console.log("Logik für Pausieren") });
    }
    buttons.push({
      text: "ABBRECHEN",
      isPrimary: false,
      onClick: () =>
        this.dispatchEvent(
          new CustomEvent("sm-switch-scene", {
            detail: { scene: "novel-selector" },
            bubbles: true,
          }),
        ),
    });
    if (!isIntro) {
      buttons.push({
        text: "ABSCHLIEßEN",
        isPrimary: false,
        onClick: () =>
          this.dispatchEvent(
            new CustomEvent("sm-switch-scene", {
              detail: { scene: "novel-selector" },
              bubbles: true,
            }),
          ),
      });
    }

    popUp.config = {
      novelColor: this.novel["novelColor"],
      title: "Was möchtest du tun?",
      descriptions,
      buttons,
      overlayClass:
        "absolute inset-0 bg-black/50 z-[100] hidden p-[4cqw] transition-opacity duration-300",
    };
    return popUp;
  }

  // Create the continue pop-up
  createContinuePopUp() {
    const popUp = PersonPopUp.create();
    const continueBtnClass =
      "py-[2.4cqw] px-[0.8cqw] rounded-[0.6cqw] font-bold text-[2.8cqw] text-center border-[0.3cqw] border-white bg-white";

    popUp.config = {
      novelColor: this.novel["novelColor"],
      infoText:
        "Es gibt einen gespeicherten Spielstand. Möchtest du die Novel dort fortsetzen oder möchtest du die Novel neu starten? Wenn du neu startest, wird der pausierte Spielstand gelöscht und die Novel startet am Anfang.",
      buttons: [
        {
          text: "WEITERSPIELEN",
          isPrimary: true,
          className: continueBtnClass,
          onClick: () => {
            popUp.toggle(false);
            console.log("Mock-Storage: Lade gespeicherten Spielstand...");
            this.resolveEvent();
          },
        },
        {
          text: "NEU STARTEN",
          isPrimary: true,
          className: continueBtnClass,
          onClick: () => {
            popUp.toggle(false);
            console.log("Mock-Storage: Lösche Spielstand, Reset auf Index 0...");
            this.eventResolver.currentEvent = this.novel["novelEvents"][0];
            this.resolveEvent();
          },
        },
      ],
      overlayClass: "absolute inset-0 bg-black/50 z-[100] hidden transition-opacity duration-200",
      modalWidth: "w-[82%]",
      btnContainerClass: "grid grid-cols-2 gap-[2.5cqw] mb-[15cqw]",
    };
    return popUp;
  }

  initContinuePopUp() {
    const debugHasSavedState = true;
    if (debugHasSavedState) {
      this.continuePopUp.toggle(true);
    } else {
      this.resolveEvent();
    }
  }

  resolveEvent() {
    this.dispatchEvent(
      new CustomEvent("resolve-event", {
        bubbles: true,
      }),
    );
  }

  createBackground() {
    const backgroundImage = new Image();
    backgroundImage.src = 'assets/Images/Background/' + this.novel['name'] + '_BG.png';
    const background = document.createElement('div');
    background.style.backgroundImage = 'url(' + backgroundImage.src + ')';
    background.id = 'background';
    background.classList.add("pointer-events-auto", "bg-[length:100%_100%]", "bg-no-repeat", "bg-center", "flex-1", "w-full", "flex", "flex-col", "justify-start", "overflow-hidden", "relative", "z-0");
    this.background = background;
  }
  
  async addCharacter(characterId) {
    let characterBox = await CharacterBox.create(this.novel['name'], characterId);
    this.background.appendChild(characterBox);
    this.eventResolver.addCharacterCallback();
  }
}

customElements.define("novel-scene", NovelScene);
