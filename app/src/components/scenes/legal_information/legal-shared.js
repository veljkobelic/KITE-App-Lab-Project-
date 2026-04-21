/**
 * Shared helpers for legal sub-pages (imprint, privacy, terms).
 * Keeps one shell layout and safe HTML escaping for JSON-driven copy.
 */

const MAIN_LINK_CLASS = "text-blue-700 underline break-words";

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isSafeHref(href) {
  const h = String(href || "").trim();
  return h.startsWith("https://") || h.startsWith("http://");
}

/**
 * One body paragraph: plain string or mixed text/link segments.
 */
function renderParagraphBlock(p) {
  if (typeof p === "string") {
    return `<p class="mb-6 text-4xl leading-[1.55] text-[#0b1a2d]">${escapeHtml(p)}</p>`;
  }
  if (!Array.isArray(p)) return "";
  const inner = p
    .map((seg) => {
      if (typeof seg === "string") return escapeHtml(seg);
      if (seg && seg.type === "text" && seg.text != null) return escapeHtml(seg.text);
      if (seg && seg.type === "link" && seg.text && seg.href && isSafeHref(seg.href)) {
        return `<a href="${escapeHtml(seg.href)}" class="${MAIN_LINK_CLASS}" rel="noopener noreferrer">${escapeHtml(seg.text)}</a>`;
      }
      return "";
    })
    .join("");
  return `<p class="mb-6 text-4xl leading-[1.55] text-[#0b1a2d]">${inner}</p>`;
}


// Renders titled sections: optional `lines` (joined with BR) and/or `paragraphs`.

export function renderLegalSections(sections) {
  if (!sections || !sections.length) return "";
  return sections
    .map((section, index) => {
      const top = index === 0 ? "" : " mt-14";
      const heading = section.heading
        ? `<h2 class="mb-4 text-6xl font-bold text-[#0b1a2d]${top}">${escapeHtml(section.heading)}</h2>`
        : "";
      let body = "";
      if (section.lines && section.lines.length) {
        body += `<p class="mb-8 text-4xl leading-[1.55] text-[#0b1a2d]">${section.lines.map(escapeHtml).join("<br />")}</p>`;
      }
      if (section.paragraphs && section.paragraphs.length) {
        body += section.paragraphs.map(renderParagraphBlock).join("");
      }
      return heading + body;
    })
    .join("");
}


// Visual-only row matching reference Datenschutz (no click handlers).

export function renderDatenschutzToolbar(toolbar) {
  if (!toolbar || !toolbar.resetLabel) return "";
  return `
    <div class="mb-8 flex w-full flex-row items-center justify-center gap-4">
      <button type="button" tabindex="-1" class="max-w-xs flex-1 cursor-default select-none rounded-lg border-2 border-[#0b1a2d] bg-white px-6 py-5 text-center text-3xl font-bold uppercase tracking-wide text-[#0b1a2d]">
        ${escapeHtml(toolbar.resetLabel)}
      </button>
      <span class="flex shrink-0 items-center justify-center rounded-full border-2 border-[#0b1a2d] px-6 py-5 text-5xl font-bold text-[#0b1a2d]" aria-hidden="true">i</span>
    </div>
  `;
}


// Full-page chrome: background, back header, scroll area, footer.

export function legalPageShell(mainColumnHtml) {
  return `
      <div class="relative flex h-full min-h-0 w-full flex-col overflow-hidden font-sans text-[#0b1a2d]">
        <div class="pointer-events-none absolute inset-0 bg-bright bg-cover"></div>
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 to-transparent"></div>
        <div class="relative z-10 flex min-h-0 w-full flex-1 flex-col">
          <back-header class="w-full shrink-0"></back-header>
          <main class="min-h-0 flex-1 overflow-y-auto px-24 py-10 pb-48 no-scrollbar">
            <div class="w-full text-left">
              ${mainColumnHtml}
            </div>
          </main>
        </div>
      </div>
    `;
}
