import {
  escapeHtml,
  fetchLegalContent,
  renderLegalSections,
} from "../../services/legal-content-service.js";

// Accordion configuration for the terms consent scene
const ACCORDION_CONFIG = [
  { key: "nutzungsbedingungen", label: "Nutzungsbedingungen" },
  { key: "datenschutz", label: "Datenschutzerklärung" },
  { key: "impressum", label: "Impressum" },
];

// Fallback body for the accordion
const FALLBACK_BODY =
  "<p class=\"mb-[2cqw] text-[2.85cqw] leading-snug text-white/90\">Inhalt konnte nicht geladen werden. Du findest die Texte später unter „Rechtliche Informationen“.</p>";

// Build the accordion item HTML
function buildAccordionItem(label, bodyHtml) {
  return `
    <details data-terms-acc class="w-full border-b border-white/25 [&_summary::-webkit-details-marker]:hidden">
      <summary
        class="flex w-full cursor-pointer select-none list-none items-center justify-between gap-[3cqw] py-[3.2cqw] pr-[0.5cqw] text-left text-[3.2cqw] font-medium text-white outline-none [&::-moz-list-bullet]:hidden"
      >
        <span>${escapeHtml(label)}</span>
        <span
          data-terms-chevron
          class="inline-block shrink-0 text-[4cqw] leading-none text-white transition-transform duration-200"
          style="transform:rotate(0deg)"
          aria-hidden="true"
          >›</span
        >
      </summary>
      <div class="pb-[3.6cqw] pt-[0.6cqw] max-h-[52cqw] overflow-y-auto no-scrollbar legal-scroll-viewport">
        ${bodyHtml}
      </div>
    </details>
  `;
}

// Build the body HTML for the accordion
function blockBodyHtml(block) {
  if (!block || !block.sections || !block.sections.length) return FALLBACK_BODY;
  return renderLegalSections(block.sections, { variant: "consentAccordion" });
}

// Attach the chevron sync to the accordion
function attachChevronSync(root) {
  root.querySelectorAll("details[data-terms-acc]").forEach((detail) => {
    const chevron = detail.querySelector("[data-terms-chevron]");
    if (!chevron) return;

    const sync = () => {
      chevron.style.transform = detail.open ? "rotate(90deg)" : "rotate(0deg)";
    };
    detail.addEventListener("toggle", sync);
    sync();
  });
}

// Build accordion HTML from legal-content.json
export async function buildTermsAccordionHtml() {
  const data = await fetchLegalContent();
  return ACCORDION_CONFIG.map(({ key, label }) => {
    const block = data ? data[key] : null;
    return buildAccordionItem(label, blockBodyHtml(block));
  }).join("");
}

// Render the accordion into the given slot and wire chevron rotation
export async function mountTermsAccordion(slotEl) {
  if (!slotEl) return;
  slotEl.innerHTML = await buildTermsAccordionHtml();
  attachChevronSync(slotEl);
}
