import "../../shared-components/headers/back-header.js";
import "../../shared-components/footer.js"; 
import { readJson, writeJson, remove, STORAGE_KEYS } from "../../services/store-service.js";
import { KnowledgeSceneContainer } from "./components/knowledge-scene-container.js";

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

    this.buildSearchBar();
    await this.buildAccordionList();
    console.log("Scene Args empfangen:", this.args);
    const savedState = readJson(STORAGE_KEYS.knowledgeUIState, null);
    console.log("Gefundener State im Storage:", savedState);

    if (this.args && this.args.restoreState) {
        this.restoreState(); 
    } else {
        remove(STORAGE_KEYS.knowledgeUIState);
    }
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
    writeJson(STORAGE_KEYS.knowledgeUIState, state);
  }

  // Load the left off state before the scene was switched
  restoreState() {
    // Fallback
    const state = readJson(STORAGE_KEYS.knowledgeUIState, null);
    if (!state) return;

    // Check if dropdowns where open
    if(state.openCategories) {
        this.categoryElements.forEach((catWrapper, index) => {
            const shouldBeOpen = state.openCategories[index];
            if (shouldBeOpen) {
                const catBtn = catWrapper.firstElementChild;
                const chevron = catBtn.querySelector('img');
                const cardsWrapper = catWrapper.lastElementChild;

                cardsWrapper.classList.remove('hidden');
                cardsWrapper.classList.add('flex');
                if (chevron) chevron.src = "assets/Images/DropDown/Arrow_Down.png";
            }
        });
    }
  }

  // --- UI AUFBAU ---

  buildSearchBar() {
    const searchContainer = document.createElement('div');
    searchContainer.className = "w-full relative flex items-center mb-[6cqw]";

    this.searchInput = document.createElement('input');
    this.searchInput.type = "text";
    this.searchInput.placeholder = "SUCHE";
    this.searchInput.className = "w-full bg-white text-[#14305d] text-[3.5cqw] p-[2cqw] rounded-[2cqw] outline-none placeholder-gray-400";

    // Clear Button (Das rote X) - Initial versteckt
    this.clearBtn = document.createElement('button');
    this.clearBtn.innerHTML = "✕"; // Einfaches Unicode-X
    this.clearBtn.className = "absolute right-[4cqw] text-red-500 text-[4cqw] hidden outline-none";
    
    // Event Listener für die Eingabe (Echtzeit-Suche)
    this.searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        this.clearBtn.classList.toggle('hidden', query.length === 0);
        this.handleSearch(query);
    });

    // Event Listener für das X
    this.clearBtn.addEventListener('click', () => {
        this.searchInput.value = "";
        this.clearBtn.classList.add('hidden');
        this.handleSearch(""); // Suche zurücksetzen
    });

    searchContainer.appendChild(this.searchInput);
    searchContainer.appendChild(this.clearBtn);
    
    // Intro Text unter der Suche
    const introText = document.createElement('h2');
    introText.innerText = "Biases im Gründungsprozess";
    introText.className = "text-[#14305d] text-[4.5cqw] text-center mb-[2cqw]";
    
    const subIntro = document.createElement('p');
    subIntro.innerText = "Wirst du anders bewertet, weil du eine Frau bist? Hier findest du die gängigsten Biases – einfach erklärt mit Beispielen aus echten Gründungssituationen.";
    subIntro.className = "text-[#14305d] text-[3.5cqw] text-left leading-[5cqw] mb-[8cqw]";

    this.mainScrollContainer.appendChild(searchContainer);
    this.mainScrollContainer.appendChild(introText);
    this.mainScrollContainer.appendChild(subIntro);
  }

  async buildAccordionList() {
    this.listContainer = document.createElement('div');
    this.listContainer.className = "flex flex-col w-full gap-[3cqw]";

    const knowledgeData = await this.getKnowledgeData(); // Lädt die Dropdown Inhalte

    knowledgeData.forEach((category, catIndex) => {
        // Kategorie-Container
        const categoryWrapper = document.createElement('div');
        categoryWrapper.className = "flex flex-col w-full";
        this.categoryElements.push(categoryWrapper);

        // Der orange Button
        const catBtn = document.createElement('button');
        catBtn.className = "w-full bg-[#F5944E] flex justify-between items-center p-[2cqw] rounded-[2cqw] text-white text-[3cqw] text-left";
        
        const catTitle = document.createElement('span');
        catTitle.innerText = category.title;
        catTitle.className = "w-[90%]";
        
        // Chevron Icon (Pfeil)
        const chevron = document.createElement('img');
        chevron.className = "w-[5cqw] h-[5cqw] object-contain";
        chevron.src = "assets/Images/DropDown/Arrow_Left.png"

        catBtn.appendChild(catTitle);
        catBtn.appendChild(chevron);

        // Container für die Karten (Initial versteckt)
        const cardsWrapper = document.createElement('div');
        cardsWrapper.className = "flex-col gap-[3cqw] mt-[3cqw] hidden";

        // Toggle-Logik
        catBtn.addEventListener('click', () => {
            const isHidden = cardsWrapper.classList.contains('hidden');
            if (isHidden) {
                cardsWrapper.classList.remove('hidden');
                cardsWrapper.classList.add('flex');
                chevron.src = "assets/Images/DropDown/Arrow_Down.png"
            } else {
                cardsWrapper.classList.add('hidden');
                cardsWrapper.classList.remove('flex');
                chevron.src = "assets/Images/DropDown/Arrow_Left.png"
            }
        });

        // Die Karten generieren
        category.items.forEach(item => {
            const card = document.createElement('div');
            card.className = "w-full bg-white p-[3cqw] rounded-[2cqw] flex flex-col gap-[1cqw] active:bg-gray-50 transition-colors hover:bg-gray-200";
            
            const title = document.createElement('h3');
            title.innerText = item.title;
            title.className = "text-[#14305d] text-[3cqw] font-bold";

            const teaser = document.createElement('p');
            teaser.innerText = item.fullText;
            teaser.className = "text-[#14305d]/80 text-[3cqw] leading-[4.5cqw] line-clamp-4"; // line-clamp kürzt den Text mit "..."

            card.appendChild(title);
            card.appendChild(teaser);

            // Klick auf Karte öffnet Detail-View
            card.addEventListener('click', (e) => {
                this.dispatchEvent(new CustomEvent("sm-switch-scene", {
                    detail: { 
                        scene : "card-scene",
                        args: {
                            title: item.title,
                            fullText: item.fullText,
                            sourceUrl: item.sourceUrl
                        } 
                    },
                    bubbles : true
                }));
        });

            cardsWrapper.appendChild(card);

            // Speichern der Karte für die Suchfunktion (Memory-Referenzierung)
            this.cardElements.push({
                domElement: card,
                parentCategory: categoryWrapper,
                cardsWrapper: cardsWrapper,
                searchText: (item.title + " " + item.fullText).toLowerCase() // Such-Index
            });
        });

        categoryWrapper.appendChild(catBtn);
        categoryWrapper.appendChild(cardsWrapper);
        this.listContainer.appendChild(categoryWrapper);
    });

    this.mainScrollContainer.appendChild(this.listContainer);
  }

  

  // --- LOGIK ---

  handleSearch(query) {
    if (query === "") {
        // Normalmodus: Alle Kategorien anzeigen, Karten verstecken, wenn Kategorie zu war
        this.categoryElements.forEach(cat => {
            cat.classList.remove('hidden');
            cat.classList.add('flex');
        });
        // Setzt die Karten in den ursprünglichen DOM-Baum zurück
        this.cardElements.forEach(cardObj => {
            cardObj.cardsWrapper.appendChild(cardObj.domElement);
            cardObj.domElement.classList.remove('hidden');
        });
    } else {
        // Suchmodus: Kategorien ausblenden, nur passende Karten flach anzeigen
        this.categoryElements.forEach(cat => {
            cat.classList.add('hidden');
            cat.classList.remove('flex');
        });

        this.cardElements.forEach(cardObj => {
            if (cardObj.searchText.includes(query)) {
                cardObj.domElement.classList.remove('hidden');
                // Hängt die passende Karte temporär direkt in den Haupt-Container, 
                // um die flache Liste aus dem Video zu simulieren
                this.listContainer.appendChild(cardObj.domElement);
            } else {
                cardObj.domElement.classList.add('hidden');
            }
        });
    }
  }

  // --- DATEN ---
  
  async getKnowledgeData() {
    let response = await fetch("assets/json/knowledge.json");
    let data = await response.json();
    console.log(data);
    return data;
  }
}

customElements.define("knowledge-scene", KnowledgeScene);