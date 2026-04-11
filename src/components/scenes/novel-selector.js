import '../headers/navigation-header.js';

const viewportSize = 1000;

const hexXDiff = 380;
const hexYEven = -298;
const hexYOdd = -112;

const hexScrollingFactor = 0.09;

// This Variable does not influence the size of Hexagons, but is a representation of a Hexagons size for scrolling calculations
const hexSizeX = 306;

class NovelSelector extends HTMLElement {
    
    bg_pos = 0;
    isDown = false;
    startX; scrollLeft;

    async connectedCallback() {
        await this.loadNovels();
        this.renderHTML();
        this.addEventListeners();
    }
    
    async loadNovels() {
        let response = await fetch("assets/novels.json");
        let data = await response.json();
        this.novels = data['visualNovels'];
    }

    renderHTML() {
        let counter = 0;
        const novelItemsHtml = this.novels.map(novel => {
            return  `${this.createHex(counter*hexXDiff, counter++%2==0 ? hexYEven : hexYOdd, novel)}`;
        }).join('');

        // base structure
        this.id = "novel-selector";
        this.classList.add("w-full", "h-full", "bg-[#6d004d]");
        this.innerHTML = `
            <navigation-header></navigation-header>
            <div id=bg-2 class="w-full h-full bg-panorama-landschaft">
                <div id=bg-1 class="w-full h-full bg-panorama">
                    <svg id=hex-canvas viewBox="0 0 ${viewportSize} ${viewportSize}" class="w-full h-full">
                        <g id=novel-hexes>
                        ${novelItemsHtml}
                        </g>
                        <foreignObject
                            id = "bubble"
                            x = "80" 
                            y = "171"
                            width = "840"
                            height = "800"
                        >
                        </foreignObject>
                    </svg>
                </div>
            </div>
        `;
    }

    moveElements = () => {
        console.log(this.bg_pos);
        document.getElementById('bg-1').style = `background-position: ${this.bg_pos * 0.001}% 0%;`;
        let hexCanvas = document.getElementById("hex-canvas");
        let novelHexes = this.querySelector('#novel-hexes');
        novelHexes.setAttribute("transform", `translate(${this.bg_pos*-hexScrollingFactor},0)`);
    }

    bubbleAnimation = (destination) => {

        let frame = 0;
        let animationLength = 150;
        let velocity = (destination - this.bg_pos)/animationLength;

        const animate = () => {
            this.bg_pos += velocity;
            this.moveElements();

            if (frame++ < animationLength) {
                requestAnimationFrame(animate);
            }
        }

        requestAnimationFrame(animate);
    }
    
    getNovel = (novelName) => {
        return this.novels.find(novel => novel.name === novelName);
    }
    
    createHex = (posX, posY, novel) => {
            return `
            <g id=${novel.name} 
                class = "hex"
                transform = translate(${posX},${posY})
            >
            <path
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
                stroke-width="12"
            />
            <foreignObject 
                x = "50" 
                y = "80"
                width = "200"
                height = "106"
                class = "flex items-center">
                <p class="w-full text-center alig text-white text-4xl leading-12 font-semibold select-none content-start">
                    ${novel.title}
                </p>
            </foreignObject>
            </g>
        `;
    }

    removeBubble = () => {
        const bubble = document.getElementById('bubble');
        bubble.replaceChildren();
    }

    createBubble = (novel) => {
        const bubble = document.getElementById('bubble');
        bubble.innerHTML = `
            <div class="relative flex flex-col items-center max-w-lg font-sans">
                
                <!-- Die Sprechblasen-Spitze (SVG) -->
                <div class="w-0 h-0 border-l-20 border-l-transparent border-r-20 border-r-transparent border-b-60"
                    style = "border-bottom-color: ${novel.novelColor}" 
                ></div>

                <!-- Hauptbox -->
                <div id="bubble-box"
                    class="text-white p-8 rounded-2xl shadow-lg w-full"
                    style = "background-color: ${novel.novelColor}"
                >
                    <!-- Text-Inhalt -->
                    <p class="text-3xl font-semibold leading-normal mb-8 select-none">
                        ${novel.description}
                    </p>

                    <!-- Button-Leiste -->
                    <div class="flex gap-4 justify-center">
                        
                        <!-- Button SPIELEN -->
                        <button class="flex items-center justify-center gap-3 bg-white text-[#10182b] px-6 py-2 rounded font-bold hover:bg-gray-200 transition-colors min-w-[140px]">
                            <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current">
                                <path d="M8 5v14l11-7z""")/>>
                            </svg>
                            SPIELEN
                        </button>

                        <!-- Button MERKEN -->
                        <button class="flex items-center justify-center gap-3 bg-white text-[#10182b] px-6 py-2 rounded font-bold hover:bg-gray-200 transition-colors min-w-[140px]">
                            <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current">
                                <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z""")/>>
                            </svg>
                            MERKEN
                        </button>

                    </div>
                </div>
            </div>
        `;
        const bubbleBox = this.querySelector('#bubble-box');
        bubbleBox.addEventListener('click', (event) => {
            event.stopPropagation();
        });
        bubbleBox.addEventListener('mousedown', (event) => {
            event.stopPropagation();
        });
    }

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
            if(event["activeHex"] === undefined) {
                console.log("NULL");
                this.removeBubble();
            }
            this.querySelectorAll(".hex").forEach(hex => {
                let path = hex.querySelector("path");
                let novel = this.getNovel(hex.id);
                if(event["activeHex"] == hex) {
                    path.setAttribute("stroke", novel.novelColor);
                    this.createBubble(novel);
                    const matrix = new DOMMatrix(window.getComputedStyle(hex).transform);
                    const hexPosition = matrix.m41;
                    //this.bg_pos = (hexPosition - (viewportSize-hexSizeX)/2) / hexScrollingFactor ;
                    //this.moveElements();
                    this.bubbleAnimation((hexPosition - (viewportSize-hexSizeX)/2) / hexScrollingFactor);
                } else {
                    path.setAttribute("stroke", novel.novelFrameColor);
                } 
            });
        });

        Array.from(this.querySelectorAll(".hex")).forEach(hex => {
            console.log("Adding listener to hex");
            hex.addEventListener("click", (event) => {
                console.log("Clicked on Hex");
                event["activeHex"] = hex;
            })
        })
    }
}

customElements.define('novel-selector', NovelSelector);
