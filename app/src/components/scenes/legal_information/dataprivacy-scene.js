import "../../headers/back-header.js";
import "../../footer.js";
import {
  escapeHtml,
  legalPageShell,
  renderDatenschutzToolbar,
  renderLegalSections,
} from "./legal-shared.js";

class DataprivacyScene extends HTMLElement {
  async connectedCallback() {
    let mainHtml =
      '<h1 class="mb-8 text-center text-3xl font-bold tracking-tight text-[#0b1a2d]">Datenschutz</h1><p class="text-base text-[#0b1a2d]">Content could not be loaded.</p>';

    try {
      const res = await fetch("assets/json/legal-content.json");
      const data = await res.json();
      const block = data.datenschutz;
      if (block) {
        const title = escapeHtml(block.title || "Datenschutz");
        const toolbar = renderDatenschutzToolbar(block.toolbar);
        const body = renderLegalSections(block.sections);
        mainHtml = `<h1 class="mb-8 text-center text-3xl font-bold tracking-tight text-[#0b1a2d]">${title}</h1>${toolbar}${body}`;
      }
    } catch (_) {
      // keep fallback 
    }

    this.innerHTML = legalPageShell(mainHtml);
  }
}

customElements.define("dataprivacy-scene", DataprivacyScene);
