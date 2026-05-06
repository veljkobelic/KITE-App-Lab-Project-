import { handleSearch } from "../logic/searchbar-logic.js";

class SearchBar extends HTMLElement {
    
    constructor() {
        super();
    }

    connectedCallback() {
        this.className = "w-full"
        this.data = this.args;
        this.cardElements = this.data.cards;
        this.categoryElements = this.data.categories;
        this.buildSearchBar();
    }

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
            handleSearch(query, this.cardElements, this.categoryElements);
        });

        // Event Listener für das X
        this.clearBtn.addEventListener('click', () => {
            this.searchInput.value = "";
            this.clearBtn.classList.add('hidden');
            handleSearch("", this.cardElements, this.categoryElements); // Suche zurücksetzen
        });

        searchContainer.appendChild(this.searchInput);
        searchContainer.appendChild(this.clearBtn);

        this.appendChild(searchContainer);
    }
}

customElements.define("search-bar", SearchBar);