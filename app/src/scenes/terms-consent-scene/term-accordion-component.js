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
    <details data-terms-acc class="group w-full [&_summary::-webkit-details-marker]:hidden">
      <summary
        class="flex w-full cursor-pointer select-none list-none items-center justify-between gap-[3cqw] py-[3.2cqw] pr-[0.5cqw] text-left text-[3.2cqw] font-medium text-white outline-none [&::-moz-list-bullet]:hidden"
      >
        <span>${escapeHtml(label)}</span>
        <img
          src="assets/Images/DropDown/Arrow_Right.png"
          alt=""
          aria-hidden="true"
          class="pointer-events-none shrink-0 h-[6cqw] w-[6cqw] object-contain group-open:hidden"
        />
        <img
          src="assets/Images/DropDown/Arrow_Down.png"
          alt=""
          aria-hidden="true"
          class="pointer-events-none hidden shrink-0 h-[6cqw] w-[6cqw] object-contain group-open:block"
        />
      </summary>
      <div class="pb-[3.6cqw] pt-[0.6cqw]">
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

// Build accordion HTML from legal-content.json
export async function buildTermsAccordionHtml() {
  const data = await fetchLegalContent();
  return ACCORDION_CONFIG.map(({ key, label }) => {
    const block = data ? data[key] : null;
    return buildAccordionItem(label, blockBodyHtml(block));
  }).join("");
}

// Render the accordion into the given slot
export async function mountTermsAccordion(slotEl) {
  if (!slotEl) return;
  slotEl.innerHTML = await buildTermsAccordionHtml();
}
