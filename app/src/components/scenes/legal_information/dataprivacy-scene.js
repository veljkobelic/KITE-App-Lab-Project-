// Datenschutz (privacy) page: JSON content, elastic scroll, info popup overlay.
import "../../headers/back-header.js";
import "../../footer.js";
import {
  attachDataprivacyInfoPopup,
  renderDataprivacyInfoPopup,
} from "./dataprivacy-info-popup.js";
import {
  attachElasticScroll,
  escapeHtml,
  legalPageShell,
  renderDataprivacyToolbar,
  renderLegalSections,
} from "./legal-shared.js";

class DataprivacyScene extends HTMLElement {
  async connectedCallback() {
    // Fallback HTML if fetch fails or block missing
    let mainHtml =
      '<h1 class="mb-[4.8cqw] text-center text-[4.8cqw] font-bold tracking-tight text-[#0b1a2d]">Datenschutz</h1><p class="text-[3cqw] leading-[1.55] text-[#0b1a2d]">Content could not be loaded.</p>';

    let overlayHtml = "";
    // data.datenschutz: title, toolbar (reset + info), sections[]
    try {
      const res = await fetch("assets/json/legal-content.json");
      const data = await res.json();
      const block = data.datenschutz;
      if (block) {
        const title = escapeHtml(block.title || "Datenschutz");
        const toolbar = renderDataprivacyToolbar(block.toolbar);
        const body = renderLegalSections(block.sections);
        mainHtml = `<h1 class="mb-[4.8cqw] text-center text-[4.8cqw] font-bold tracking-tight text-[#213a60]">${title}</h1>${toolbar}${body}`;
        if (block.toolbar) overlayHtml = renderDataprivacyInfoPopup(block.toolbar);
      }
    } catch (_) {
      // keep fallback
    }

    // overlayHtml is appended outside the scroll transform (see legalPageShell)
    this.innerHTML = legalPageShell(mainHtml, overlayHtml);
    attachElasticScroll(this);
    attachDataprivacyInfoPopup(this);
  }
}

customElements.define("dataprivacy-scene", DataprivacyScene);
