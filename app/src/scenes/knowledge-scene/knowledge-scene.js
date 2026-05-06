import { KnowledgeSceneContainer } from "./components/knowledge-scene-container.js";
import { restoreState, readState, writeState } from "./logic/restore-logic.js";
import "./components/searchbar.js";
import "./components/accordion.js"

class KnowledgeScene extends HTMLElement {
  
  constructor() {
    super();
    // Der interne State der Komponente
    this.searchQuery = "";
    // Speichert Referenzen zu allen DOM-Karten für eine extrem schnelle Suche
    this.cardElements = []; 
    this.categoryElements = [];
  }

  async connectedCallback() {
    const knowledgeSceneContainer = document.createElement("knowledge-scene-container");
    this.appendChild(knowledgeSceneContainer)
    this.mainScrollContainer = knowledgeSceneContainer.querySelector("#main-scroll-container");

    const searchBar = document.createElement("search-bar");
    searchBar.args = { cards: this.cardElements, categories: this.categoryElements }
    this.mainScrollContainer.appendChild(searchBar);

    this.buildHeadingAndDesc();

    const accordion = document.createElement("accordion-element");
    accordion.args = { cards: this.cardElements, categories: this.categoryElements }

    accordion.addEventListener("accordion-ready", () => {
        // Dieser Block wird erst ausgeführt, wenn das Accordion das JSON geladen 
        // und das Array this.categoryElements vollständig gefüllt hat.
        readState(this.args, this.categoryElements);
    });
    
    this.mainScrollContainer.appendChild(accordion);

  }

  // When switching to the cards scene the UI state should be saved when turning back again to the knowledge scene
  disconnectedCallback() {
    const state = {
      openCategories: this.categoryElements.map(cat => {
        const cardsWrapper = cat.lastElementChild;
        return !cardsWrapper.classList.contains('hidden');
      })
    };

    // Save UI state to storage
    writeState(state);
  }

  // --- UI AUFBAU ---

  buildHeadingAndDesc() {
    // Intro Heading unter der Suche
    const introText = document.createElement('h2');
    introText.innerText = "Biases im Gründungsprozess";
    introText.className = "text-[#14305d] text-[4.5cqw] text-center mb-[2cqw]";
    
    // Intro Text unter der Suche
    const subIntro = document.createElement('p');
    subIntro.innerText = "Wirst du anders bewertet, weil du eine Frau bist? Hier findest du die gängigsten Biases – einfach erklärt mit Beispielen aus echten Gründungssituationen.";
    subIntro.className = "text-[#14305d] text-[3.5cqw] text-left leading-[5cqw] mb-[8cqw]";

    this.mainScrollContainer.appendChild(introText);
    this.mainScrollContainer.appendChild(subIntro);
  }
}

customElements.define("knowledge-scene", KnowledgeScene);