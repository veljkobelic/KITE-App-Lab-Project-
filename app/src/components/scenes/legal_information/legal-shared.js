// Shared helpers for legal sub-pages: safe HTML from JSON, layout shell, Datenschutz toolbar, elastic scroll.

// Link styling inside rendered legal paragraphs
const MAIN_LINK_CLASS = "text-blue-700 underline break-words";

// Escape text for safe insertion into HTML
export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Only allow http(s) links in mixed text+link paragraphs
function isSafeHref(href) {
  const h = String(href || "").trim();
  return h.startsWith("https://") || h.startsWith("http://");
}

// One paragraph: plain string or array of text / link segments
function renderParagraphBlock(p) {
  if (typeof p === "string") {
    return `<p class="mb-[2.4cqw] text-[3.6cqw] leading-tight text-[#0b1a2d]">${escapeHtml(p)}</p>`;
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
    
  return `<p class="mb-[2.4cqw] text-[3.6cqw] leading-tight text-[#0b1a2d]">${inner}</p>`;
}

// Build HTML for all sections (heading, optional lines, optional paragraphs)
export function renderLegalSections(sections) {
  if (!sections || !sections.length) return "";
  return sections
    .map((section, index) => {
      const top = index === 0 ? "" : " mt-[5.6cqw]";
      const heading = section.heading
        ? `<h2 class="mb-[3.2cqw] text-[3.6cqw] font-bold text-[#0b1a2d]${top}">${escapeHtml(section.heading)}</h2>`
        : "";
      
      let body = "";
      if (section.lines && section.lines.length) {
        body += `<p class="mb-[3.2cqw] text-[3.6cqw] leading-tight text-[#0b1a2d]">${section.lines.map(escapeHtml).join("<br />")}</p>`;
      }
      if (section.paragraphs && section.paragraphs.length) {
        body += section.paragraphs.map(renderParagraphBlock).join("");
      }
      return heading + body;
    })
    .join("");
}

// Datenschutz-only row: reset label (visual) + info button (opens popup)
export function renderDataprivacyToolbar(toolbar) {
  if (!toolbar || !toolbar.resetLabel) return "";
  return `
    <div class="mb-[6cqw] mt-[6cqw] flex w-full flex-row items-center justify-between">
      <div class="h-[6cqw] w-[6cqw] shrink-0"></div>
      
      <button type="button" tabindex="-1" class="cursor-default select-none rounded border-[0.1cqw] border-[#0b1a2d] bg-transparent px-[4cqw] py-[2.4cqw] text-center text-[2.4cqw] font-bold uppercase tracking-wider text-[#0b1a2d]">
        ${escapeHtml(toolbar.resetLabel)}
      </button>

      <button type="button" data-info-open aria-label="Info" class="flex shrink-0 cursor-pointer items-center justify-center transition-opacity active:opacity-70">
        <img src="assets/Images/Buttons/Info_Circle.png" alt="" class="h-[6cqw] w-[6cqw] object-contain pointer-events-none select-none" />
      </button>
    </div>
  `;
}

// Outer layout: backgrounds, back header, scroll column; optional overlay HTML after main (e.g. modal)
export function legalPageShell(mainColumnHtml, overlayHtml = "") {
  return `
      <div class="relative flex h-full min-h-0 w-full flex-col overflow-hidden font-sans text-[#0b1a2d]">
        <div class="pointer-events-none absolute inset-0 bg-bright bg-cover"></div>
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 to-transparent"></div>
        <div class="relative z-10 flex min-h-0 w-full flex-1 flex-col">
          <back-header class="w-full shrink-0"></back-header>
          <main data-legal-viewport class="min-h-0 flex-1 overflow-hidden no-scrollbar select-none">
            <div data-legal-content class="w-full text-left will-change-transform px-[9.6cqw] py-[4cqw] pb-[19.2cqw]">
              ${mainColumnHtml}
            </div>
          </main>
        </div>
        ${overlayHtml}
      </div>
    `;
}

// Drag + wheel vertical scroll with overscroll bounce (same idea as novel-selector)
const velocityDragFactor = 5;
const scrollDragFactor = 1.35;
const dragClickThresholdPx = 6;

// Attach after innerHTML: binds [data-legal-viewport] / [data-legal-content] inside rootEl
export function attachElasticScroll(rootEl) {
  const viewport = rootEl.querySelector("[data-legal-viewport]");
  const content = rootEl.querySelector("[data-legal-content]");
  if (!viewport || !content) return;

  let scrollPos = 0;
  let scrollingVelocity = 0;
  let isDown = false;
  let startY = 0;
  let dragStartY = 0;
  let dragMoved = false;
  let rafId = 0;

  const moveElements = () => {
    rafId = 0;
    content.style.transform = `translate3d(0, ${-scrollPos}px, 0)`;

    const maxScroll = Math.max(0, content.scrollHeight - viewport.clientHeight);

    if (scrollPos < 0) {
      scrollingVelocity = 30 + Math.abs(scrollPos) / 30;
    } else if (scrollPos > maxScroll) {
      scrollingVelocity = -(30 + Math.abs(scrollPos - maxScroll) / 30);
    }

    if (scrollingVelocity !== 0 && !isDown) {
      const wasBelow = scrollPos < 0;
      const wasAbove = scrollPos > maxScroll;
      scrollPos += scrollingVelocity;

      if (wasBelow && scrollPos > 0) {
        scrollPos = 0;
        scrollingVelocity = 0;
      } else if (wasAbove && scrollPos < maxScroll) {
        scrollPos = maxScroll;
        scrollingVelocity = 0;
      } else {
        const velocityDrag = velocityDragFactor + Math.abs(scrollingVelocity / 30);
        if (scrollingVelocity > 0) {
          scrollingVelocity =
            scrollingVelocity >= velocityDrag ? scrollingVelocity - velocityDrag : 0;
        } else {
          scrollingVelocity =
            scrollingVelocity <= -velocityDrag ? scrollingVelocity + velocityDrag : 0;
        }
      }

      if (scrollingVelocity !== 0 || scrollPos < 0 || scrollPos > maxScroll) {
        rafId = requestAnimationFrame(moveElements);
      }
    }
  };

  const getY = (event) => {
    if (event.pageY != null) return event.pageY;
    if (event.touches && event.touches[0]) return event.touches[0].pageY;
    if (event.changedTouches && event.changedTouches[0]) return event.changedTouches[0].pageY;
    return 0;
  };

  const dragEnd = () => {
    if (!isDown) return;
    isDown = false;
    window.removeEventListener("mousemove", drag);
    window.removeEventListener("mouseup", dragEnd);
    moveElements();
  };

  const drag = (event) => {
    if (!isDown) return;
    const y = getY(event);
    const walk = y - startY;
    startY = y;
    
    if (!dragMoved && Math.abs(y - dragStartY) > dragClickThresholdPx) dragMoved = true;
    
    scrollPos -= walk * scrollDragFactor;
    scrollingVelocity = -(walk * scrollDragFactor);
    moveElements();
  };

  const dragStart = (event) => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    isDown = true;
    dragMoved = false;
    const y0 = getY(event);
    startY = y0;
    dragStartY = y0;
    scrollingVelocity = 0;

    if (event.type === "mousedown") {
      event.preventDefault();
      window.addEventListener("mousemove", drag);
      window.addEventListener("mouseup", dragEnd);
    }
  };

  viewport.addEventListener("mousedown", dragStart);
  viewport.addEventListener("touchstart", dragStart, { passive: true });
  viewport.addEventListener("touchmove", drag, { passive: true });
  viewport.addEventListener("touchend", dragEnd);
  viewport.addEventListener("touchcancel", dragEnd);

  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      const maxScroll = Math.max(0, content.scrollHeight - viewport.clientHeight);
      let d = e.deltaY + e.deltaX;

      if (scrollPos < 0 && d < 0) {
        d /= 1 + Math.abs(scrollPos) / 200;
      } else if (scrollPos > maxScroll && d > 0) {
        d /= 1 + Math.abs(scrollPos - maxScroll) / 200;
      }

      scrollPos += d;
      scrollingVelocity = 0;
      moveElements();
    },
    { passive: false }
  );

  viewport.addEventListener(
    "click",
    (e) => {
      if (dragMoved) {
        e.preventDefault();
        e.stopPropagation();
        dragMoved = false;
      }
    },
    true
  );

  viewport.addEventListener("dragstart", (e) => e.preventDefault());

  const onResize = () => {
    const maxScroll = Math.max(0, content.scrollHeight - viewport.clientHeight);
    scrollPos = Math.min(Math.max(0, scrollPos), maxScroll);
    moveElements();
  };
  
  window.addEventListener("resize", onResize);
  requestAnimationFrame(moveElements);
}