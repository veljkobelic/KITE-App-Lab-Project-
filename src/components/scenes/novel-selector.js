class NovelSelector extends HTMLElement {
    
    async connectedCallback() {

        console.log("Added New Novel Selector Component");

        let response = await fetch("assets/novels.json");
        let data = await response.json();
        this.novels = data['visualNovels'];

        // HTML for the list
        const novelItemsHtml = this.novels.map(novel => `
            <div data-id="${novel.name}" 
                 class="novel-item group w-full text-center py-4 cursor-pointer hover:bg-gray-50 transition-colors border-b border-black last:border-b-0">
                <span class="text-xl font-medium text-gray-900 group-hover:text-blue-600 tracking-tight">
                    ${novel.title}
                </span>
            </div>
        `).join('');

        // base structure
        this.innerHTML = `
            <div class="w-full h-full bg-[#6d004d]">
                <div id=bg-2 class="w-full h-300 bg-panorama-landschaft">
                    <div id=bg-1 class="w-full h-300 bg-panorama">
                    </div>
                </div>
            </div>
            
        `;
        

        this.addEventListeners();
    }

    bg_pos = 0;

    // listener for clicking on a novel
    addEventListeners() {
        this.addEventListener("wheel", (e) => {
            console.log("Wheel Event " + e.deltaY);
            this.bg_pos += e.deltaY > 0 ? 1 : -1;
            console.log(this.bg_pos);
            document.getElementById('bg-1').style = `background-position: ${this.bg_pos}% 0%;`
        });
    }
}

customElements.define('novel-selector', NovelSelector);
