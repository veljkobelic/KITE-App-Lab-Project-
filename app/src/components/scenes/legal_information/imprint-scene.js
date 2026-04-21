import "../../headers/back-header.js";
import "../../footer.js";
import {
  escapeHtml,
  legalPageShell,
  renderLegalSections,
} from "./legal-shared.js";

class ImprintScene extends HTMLElement {
  async connectedCallback() {
    let mainHtml =
      '<h1 class="mb-8 text-center text-3xl font-bold tracking-tight text-[#0b1a2d]">Impressum</h1><p class="text-base text-[#0b1a2d]">Content could not be loaded.</p>';

    try {
      const res = await fetch("assets/json/legal-content.json");
      const data = await res.json();
      const block = data.impressum;
      if (block) {
        const title = escapeHtml(block.title || "Impressum");
        const body = renderLegalSections(block.sections);
        mainHtml = `<h1 class="mb-8 text-center text-3xl font-bold tracking-tight text-[#0b1a2d]">${title}</h1>${body}`;
      }
    } catch (_) {
      // keep fallback
    }

    this.innerHTML = legalPageShell(mainHtml);
  }
}

customElements.define("imprint-scene", ImprintScene);
