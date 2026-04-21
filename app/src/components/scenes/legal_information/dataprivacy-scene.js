import "../../headers/back-header.js";
import "../../footer.js";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

class DataprivacyScene extends HTMLElement {
  async connectedCallback() {
    let title = "Dataprivacy";
    let bodyHtml = "<p class=\"text-lg leading-relaxed text-[#0b1a2d]\">Inhalt konnte nicht geladen werden.</p>";

    try {
      const res = await fetch("assets/json/legal-content.json");
      const data = await res.json();
      const block = data.datenschutz;
      if (block) {
        title = block.title || title;
        bodyHtml = (block.paragraphs || [])
          .map(
            (p) =>
              `<p class="text-lg leading-relaxed text-[#0b1a2d] mb-6 last:mb-0">${escapeHtml(p)}</p>`
          )
          .join("");
      }
    } catch (_) {
      /* keep fallback */
    }

    this.innerHTML = `
      <div class="relative flex flex-col w-full h-full min-h-0 overflow-hidden">
        <div class="pointer-events-none absolute inset-0 bg-bright bg-cover"></div>
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 to-transparent"></div>
        <div class="relative z-10 flex flex-col flex-1 min-h-0 w-full">
          <back-header class="w-full shrink-0"></back-header>
          <main class="flex-1 min-h-0 overflow-y-auto no-scrollbar px-6 py-8 pb-48">
            <div class="max-w-md mx-auto w-full">
              <h1 class="text-3xl font-bold text-[#0b1a2d] mb-8 tracking-tight">${escapeHtml(title)}</h1>
              <div class="font-sans">${bodyHtml}</div>
            </div>
          </main>
        </div>
        <main-footer active-scene="novel-selector"></main-footer>
      </div>
    `;
  }
}

customElements.define("dataprivacy-scene", DataprivacyScene);
