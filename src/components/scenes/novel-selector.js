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


        let hexagon = `
            <path d="
            M 96.5,0 
            L 209.5,0 
            Q 229.5,0 239.5,17.3
            L 296,115.7
            Q 306,133 296,150.3
            L 239.5,248.7
            Q 229.5,266 209.5,266
            L 96.5,266
            Q 76.5,266 66.5,248.7
            L 10,150.3
            Q 0,133 10,115.7
            L 66.5,17.3
            Q 76.5,0 96.5,0
            Z" 
            fill="lime" 
            stroke="red" 
            stroke-width="12"/>
            <foreignObject x="50" y="80" width="200" height="106" class="flex items-center">
                <p class="w-full text-center alig text-white text-4xl leading-12 font-semibold select-none content-start">Eltern Informieren</p>
            </foreignObject>
        `;

        // base structure
        this.innerHTML = `
            <div class="w-full h-full bg-[#6d004d]">
                <div id=bg-2 class="w-full h-300 bg-panorama-landschaft">
                    <div id=bg-1 class="w-full h-300 bg-panorama">
                        <svg viewBox="0 0 1000 1000" class="w-full h-full">
                            ${hexagon}
                        <svg>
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
