import {
  attachDocumentPageDragScroll,
  documentPageShell,
} from "../../shared-components/document-page-shared.js";

// Default Einstieg Novel
const DEFAULT_EINSTIEG = {
  title: "Mehr zu KITE",
  novelColor: "#aa1c02",
  novelFrameColor: "#d04c03",
  name: "Einstieg",
};

// Load the Einstieg Novel
async function loadEinstiegNovel() {
  let novel = { ...DEFAULT_EINSTIEG };
  try {
    const res = await fetch("assets/json/novels.json");
    const data = await res.json();
    const found = data.visualNovels?.find((n) => n.name === "Einstieg");
    if (found) novel = found;
  } catch {
    /* keep default */
  }
  return novel;
}

// Dispatch a switch event
function dispatchSwitch(host, detail) {
  host.dispatchEvent(
    new CustomEvent("sm-switch-scene", {
      detail,
      bubbles: true,
      composed: true,
    }),
  );
}

// Wire the About Kite Navigation
function wireAboutKiteNav(host, einstiegNovel) {
  host.querySelector('[data-about-nav="novel-selector"]')?.addEventListener("click", () => {
    dispatchSwitch(host, { scene: "novel-selector" });
  });

  host.querySelector('[data-about-nav="einstieg"]')?.addEventListener("click", () => {
    dispatchSwitch(host, {
      scene: "novel-scene",
      args: { novel: einstiegNovel, needBaseHeader: true },
    });
  });

  host.querySelector('[data-about-nav="knowledge"]')?.addEventListener("click", () => {
    dispatchSwitch(host, { scene: "knowledge" });
  });
}

// Initialize the About Kite Scene
export async function initAboutKiteScene(hostEl) {
  const einstiegNovel = await loadEinstiegNovel();
  hostEl.innerHTML = documentPageShell(hostEl.buildMainColumnHtml(einstiegNovel));
  attachDocumentPageDragScroll(hostEl);
  wireAboutKiteNav(hostEl, einstiegNovel);
}
