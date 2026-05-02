import "../../shared-components/headers/back-header.js";
import "../../shared-components/footer.js";
import {
  BOOKMARK_HEX_W_CQW,
  BOOKMARK_HEX_H_CQW,
  buildBookmarkHoneycombModel,
  fetchBookmarkedSelectableNovels,
} from "./bookmark-logic.js";

class BookmarksScene extends HTMLElement {

  // Load the bookmarked novels and render the bookmark honeycomb
  async connectedCallback() {
    console.log("Bookmarks Scene loaded");

    this.innerHTML = `
      <div class="relative flex h-full min-h-0 w-full flex-col overflow-hidden font-sans text-[#0b1a2d]">
        <div class="pointer-events-none absolute inset-0 bg-bright bg-cover"></div>

        <div class="relative z-10 flex min-h-0 w-full flex-1 flex-col">
          <back-header class="w-full shrink-0"></back-header>

          <div class="min-h-0 flex-1 w-full overflow-y-auto no-scrollbar overflow-x-hidden">
            <div class="flex w-full flex-col items-center gap-[3.2cqw] px-[6cqw] py-[3.6cqw] pb-[24cqw]">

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

              <div id="hex-grid" class="mt-[4cqw] flex w-full justify-center overflow-visible"></div>

            </div>
          </div>

          <main-footer active-scene="bookmarks-scene"></main-footer>
        </div>
      </div>
    `;

    await this.renderBookmarkedNovelHexes();
  }

  // Render the hexagons for the bookmark honeycomb
  async renderBookmarkedNovelHexes() {
    const novelsToShow = await fetchBookmarkedSelectableNovels();
    this.renderHexes(novelsToShow);
    this.attachHexNavigateListeners(novelsToShow);
  }

  // Render the hexagons for the bookmark honeycomb
  renderHexes(novels) {
    const grid = this.querySelector("#hex-grid");
    if (!grid) return;

    const model = buildBookmarkHoneycombModel(novels);
    if (model == null) {
      grid.innerHTML = "";
      return;
    }

    const { placements, boxWidth, boxHeight } = model;

    const tiles = placements
      .map(({ novel, left, top }) =>
        this.createAbsoluteHex(novel, left, top),
      )
      .join("");

    grid.innerHTML =
      `<div class="relative mx-auto shrink-0 overflow-visible"` +
      ` style="width:${boxWidth}cqw;height:${boxHeight}cqw">${tiles}</div>`;
  }

  // Attach the navigate listeners to the hexagons
  attachHexNavigateListeners(novels) {
    const grid = this.querySelector("#hex-grid");
    if (!grid) return;

    for (const novel of novels) {
      const hex = grid.querySelector(`[data-id="${CSS.escape(novel.name)}"]`);
      if (!hex) continue;

      hex.classList.add("cursor-pointer", "select-none");
      hex.addEventListener("click", () => {
        this.dispatchEvent(
          new CustomEvent("sm-switch-scene", {
            detail: {
              scene: "novel-scene",
              args: { novel },
            },
            bubbles: true,
            composed: true,
          }),
        );
      });
    }
  }

  // Create the absolute hex for the bookmark honeycomb
  createAbsoluteHex(novel, leftCqw, topCqw) {
    return `
      <div data-id="${novel.name}"
        class="absolute flex shrink-0 items-center justify-center"
        style="left:${leftCqw}cqw;top:${topCqw}cqw;width:${BOOKMARK_HEX_W_CQW}cqw;height:${BOOKMARK_HEX_H_CQW}cqw;"
      >
        <svg viewBox="0 0 296 266" class="absolute inset-0 z-0 h-full w-full overflow-visible">
          <path
            d="M 96.5,0 L 209.5,0 Q 229.5,0 239.5,17.3 L 296,115.7 Q 306,133 296,150.3 L 239.5,248.7 Q 229.5,266 209.5,266 L 96.5,266 Q 76.5,266 66.5,248.7 L 10,150.3 Q 0,133 10,115.7 L 66.5,17.3 Q 76.5,0 96.5,0 Z"
            fill="${novel.novelColor}"
            stroke="${novel.novelFrameColor}"
            stroke-width="12"
          />
        </svg>

        <div class="relative z-10 w-[80%] text-center text-white text-[3.6cqw] font-semibold leading-tight pointer-events-none">
          ${novel.title}
        </div>
      </div>
    `;
  }
}

customElements.define("bookmarks-scene", BookmarksScene);
