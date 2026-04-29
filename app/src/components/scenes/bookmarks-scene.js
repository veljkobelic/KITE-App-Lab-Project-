import "../headers/back-header.js";
import "../footer.js";

class BookmarksScene extends HTMLElement {

  connectedCallback() {
    console.log("Bookmarks Scene loaded");

    this.innerHTML = `
      <div class="relative flex h-full min-h-0 w-full flex-col overflow-hidden font-sans text-[#0b1a2d]">
        <div class="pointer-events-none absolute inset-0 bg-bright bg-cover"></div>

        <div class="relative z-10 flex min-h-0 w-full flex-1 flex-col">
          <back-header class="w-full shrink-0"></back-header>

          <div class="min-h-0 flex-1 w-full overflow-y-auto no-scrollbar">
            <div class="flex w-full flex-col items-center gap-[3.2cqw] px-[6cqw] py-[3.6cqw] pb-[12cqw]">

              <div class="flex w-full flex-col items-center gap-[1.6cqw]">
                <img
                  src="assets/Images/IconsAndLogos/Icon_Favorites.png"
                  alt=""
                  class="w-[25.6cqw] aspect-square object-contain pointer-events-none select-none"
                />
                <h1 class="select-none text-center text-[4.8cqw] font-bold tracking-tight text-[#284673]">
                  GEMERKTE NOVELS
                </h1>
              </div>

              <div id="hex-grid" class="flex w-full flex-wrap items-center justify-center gap-[4cqw] mt-[4cqw]"></div>

            </div>
          </div>

          <main-footer active-scene="bookmarks-scene"></main-footer>
        </div>
      </div>
    `;

    this.renderHexes([]);
  }

  // Renders a list of novels as hexagons inside the #hex-grid container.
  // Empty list -> empty container. Hookup point for future remembered-novels logic.
  renderHexes(novels) {
    const grid = this.querySelector("#hex-grid");
    if (!grid) return;

    grid.innerHTML = novels.map(novel => this.createHex(novel)).join("");
  }

  createHex(novel) {
    return `
      <div data-id="${novel.name}"
        class="relative flex items-center justify-center"
        style="width: 29.6cqw; height: 26.6cqw;"
      >
        <svg viewBox="0 0 296 266" class="absolute inset-0 w-full h-full z-0 overflow-visible">
          <path
            d="M 96.5,0 L 209.5,0 Q 229.5,0 239.5,17.3 L 296,115.7 Q 306,133 296,150.3 L 239.5,248.7 Q 229.5,266 209.5,266 L 96.5,266 Q 76.5,266 66.5,248.7 L 10,150.3 Q 0,133 10,115.7 L 66.5,17.3 Q 76.5,0 96.5,0 Z"
            fill="${novel.novelColor}"
            stroke="${novel.novelFrameColor}"
            stroke-width="12"
          />
        </svg>

        <div class="relative z-10 w-[80%] text-center text-white text-[3.6cqw] font-semibold pointer-events-none">
          ${novel.title}
        </div>
      </div>
    `;
  }
}

customElements.define("bookmarks-scene", BookmarksScene);
