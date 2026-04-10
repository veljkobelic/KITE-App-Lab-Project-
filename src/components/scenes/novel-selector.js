import '../headers/navigation-header.js';

class NovelSelector extends HTMLElement {

    novels = {};
    
    getNovel = (novelName) => {
        return this.novels.find(novel => novel.name === novelName);
    }
    
    createHex = (posX, posY, novelName) => {
            const novel = this.getNovel(novelName);
            return `
            <g id=${novelName} class = "hex">
            <path
            transform = translate(${posX},${posY})
            d="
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
            fill=${novel.novelColor} 
            stroke=${novel.novelFrameColor}
            stroke-width="12"/>
            <foreignObject 
                x = "50" 
                y = "80"
                width = "200"
                height = "106"
                transform = translate(${posX},${posY})
                class = "flex items-center">
                <p class="w-full text-center alig text-white text-4xl leading-12 font-semibold select-none content-start">
                    ${novel.title}
                </p>
            </foreignObject>
            </g>
        `;
    }
    
    async connectedCallback() {

        console.log("Added New Novel Selector Component");
        
        let response = await fetch("assets/novels.json");
        let data = await response.json();
        this.novels = data['visualNovels'];
        

        let counter = 0;
        const novelItemsHtml = this.novels.map(novel => {
            counter++;
            return  `${this.createHex(counter*380, counter%2==0 ? 420 : 222, novel.name)}`;
        }).join('');

        // base structure
        this.id = "novel-selector";
        this.classList.add("w-full", "h-full", "bg-[#6d004d]");
        this.innerHTML = `
            <navigation-header></navigation-header>
            <div id=bg-2 class="w-full h-full bg-panorama-landschaft">
                <div id=bg-1 class="w-full h-full bg-panorama">
                    <svg id=hex-canvas viewBox="0 0 1000 1000" class="w-full">
                        ${novelItemsHtml}
                    </svg>
                </div>
            </div>
        `;

        Array.from(this.querySelectorAll(".hex")).forEach(hex => {
            console.log("Adding listener to hex");
            hex.addEventListener("click", (event) => {
                console.log("Clicked on Hex");
                event["activeHex"] = hex;
            })
        })

        this.addEventListeners();
    }

    bg_pos = 0;
    isDown = false;
    startX; scrollLeft;

    // listener for clicking on a novel
    addEventListeners() {
        this.addEventListener("wheel", (e) => {
            console.log("Wheel Event " + e.deltaY);
            this.bg_pos -= (e.deltaY + e.deltaX);
            this.moveElements()
        });

        this.addEventListener('mousedown', (e) => {
            this.isDown = true;
            this.startX = e.pageX;
        });
        this.addEventListener('mouseleave', () => this.isDown = false);
        this.addEventListener('mouseup', () => this.isDown = false);
        this.addEventListener('mousemove', (e) => {
            if (!this.isDown) return;
            const x = e.pageX;
            const walk = (x - this.startX);
            this.startX = e.pageX;
            this.bg_pos -= (walk*24.3);
            this.moveElements();
        });
        this.addEventListener('click', (event) => {
            this.querySelectorAll(".hex").forEach(hex => {
                let path = hex.querySelector("path");
                let novel = this.getNovel(hex.id);
                if(event["activeHex"] == hex) {
                    path.setAttribute("stroke", novel.novelColor);
                } else {
                    path.setAttribute("stroke", novel.novelFrameColor);
                } 
            });
        })
    }

    moveElements() {
        console.log(this.bg_pos);
        document.getElementById('bg-1').style = `background-position: ${this.bg_pos * 0.001}% 0%;`;
        let hexCanvas = document.getElementById("hex-canvas");
        let vb = hexCanvas.viewBox.baseVal;
        hexCanvas.setAttribute('viewBox', `${this.bg_pos*0.09} ${vb.y} ${vb.width} ${vb.height}`);
    }
}

customElements.define('novel-selector', NovelSelector);

