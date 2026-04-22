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
    return `<p class="mb-6 text-4xl leading-tight text-[#0b1a2d]">${escapeHtml(p)}</p>`;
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
  return `<p class="mb-6 text-4xl leading-tight text-[#0b1a2d]">${inner}</p>`;
}


// Renders titled sections: optional `lines` (joined with BR) and/or `paragraphs`.

export function renderLegalSections(sections) {
  if (!sections || !sections.length) return "";
  return sections
    .map((section, index) => {
      const top = index === 0 ? "" : " mt-14";
      const heading = section.heading
        ? `<h2 class="mb-8 text-4xl font-bold text-[#0b1a2d]${top}">${escapeHtml(section.heading)}</h2>`
        : "";
      let body = "";
      if (section.lines && section.lines.length) {
        body += `<p class="mb-8 text-4xl leading-tight text-[#0b1a2d]">${section.lines.map(escapeHtml).join("<br />")}</p>`;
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


// Full-page: background, back header, scroll area, footer.

export function legalPageShell(mainColumnHtml) {
  return `
      <div class="relative flex h-full min-h-0 w-full flex-col overflow-hidden font-sans text-[#0b1a2d]">
        <div class="pointer-events-none absolute inset-0 bg-bright bg-cover"></div>
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 to-transparent"></div>
        <div class="relative z-10 flex min-h-0 w-full flex-1 flex-col">
          <back-header class="w-full shrink-0"></back-header>
          <main data-legal-viewport class="min-h-0 flex-1 overflow-hidden no-scrollbar cursor-grab select-none">
            <div data-legal-content class="w-full text-left will-change-transform px-24 py-10 pb-48">
              ${mainColumnHtml}
            </div>
          </main>
        </div>
      </div>
    `;
}

// Drag-to-scroll with elastic overscroll and spring-back release.
// Inspired by the velocity-based physics used in novel-selector.js.
const SPRING_STIFFNESS = 0.22;
const SPRING_SNAP_EPSILON = 0.5;
const INERTIA_DRAG_BASE = 1.5;
const INERTIA_DRAG_FACTOR = 30;
const RUBBER_BAND = 250;
const DRAG_THRESHOLD = 6;
const DRAG_SPEED = 1.6;
const WHEEL_SPEED = 1.0;
const MAX_VELOCITY = 120;

export function attachElasticScroll(rootEl) {
  const viewport = rootEl.querySelector("[data-legal-viewport]");
  const content = rootEl.querySelector("[data-legal-content]");
  if (!viewport || !content) return;

  const state = {
    pos: 0,
    velocity: 0,
    isDown: false,
    dragMoved: false,
    startY: 0,
    lastY: 0,
    lastT: 0,
    maxPos: 0,
    rafId: 0,
  };

  const refreshMaxPos = () => {
    state.maxPos = Math.max(0, content.scrollHeight - viewport.clientHeight);
  };

  const apply = () => {
    content.style.transform = `translate3d(0, ${-state.pos}px, 0)`;
  };

  const overshoot = () => {
    if (state.pos < 0) return -state.pos;
    if (state.pos > state.maxPos) return state.pos - state.maxPos;
    return 0;
  };

  const outSign = () => {
    if (state.pos < 0) return -1;
    if (state.pos > state.maxPos) return 1;
    return 0;
  };

  const step = () => {
    state.rafId = 0;
    const maxPos = state.maxPos;
    let alive = true;

    if (state.pos < 0 || state.pos > maxPos) {
      // Exponential spring toward nearest bound, no overshoot.
      const target = state.pos < 0 ? 0 : maxPos;
      const delta = target - state.pos;
      if (Math.abs(delta) < SPRING_SNAP_EPSILON) {
        state.pos = target;
        state.velocity = 0;
        alive = false;
      } else {
        state.pos += delta * SPRING_STIFFNESS;
        state.velocity = 0;
      }
    } else if (state.velocity !== 0) {
      const next = state.pos + state.velocity;
      if (next < 0) {
        state.pos = 0;
        state.velocity = 0;
        alive = false;
      } else if (next > maxPos) {
        state.pos = maxPos;
        state.velocity = 0;
        alive = false;
      } else {
        state.pos = next;
        const drag = INERTIA_DRAG_BASE + Math.abs(state.velocity) / INERTIA_DRAG_FACTOR;
        if (state.velocity > 0) {
          state.velocity = state.velocity > drag ? state.velocity - drag : 0;
        } else {
          state.velocity = state.velocity < -drag ? state.velocity + drag : 0;
        }
        if (state.velocity === 0) alive = false;
      }
    } else {
      alive = false;
    }

    apply();

    if (alive && !state.isDown) {
      state.rafId = requestAnimationFrame(step);
    }
  };

  const kick = () => {
    if (!state.rafId && !state.isDown) {
      state.rafId = requestAnimationFrame(step);
    }
  };

  const stopRaf = () => {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
  };

  const getY = (event) => {
    if (event.pageY != null) return event.pageY;
    if (event.changedTouches && event.changedTouches[0]) return event.changedTouches[0].pageY;
    if (event.touches && event.touches[0]) return event.touches[0].pageY;
    return 0;
  };

  const clampVelocity = (v) => {
    if (v > MAX_VELOCITY) return MAX_VELOCITY;
    if (v < -MAX_VELOCITY) return -MAX_VELOCITY;
    return v;
  };

  const dragMove = (event) => {
    if (!state.isDown) return;
    const y = getY(event);
    const dy = y - state.lastY;
    state.lastY = y;

    if (!state.dragMoved && Math.abs(y - state.startY) > DRAG_THRESHOLD) {
      state.dragMoved = true;
    }

    let delta = -dy * DRAG_SPEED;

    // Rubber-band: dampen additional motion when already out of bounds
    // and still pulling further past the edge.
    const over = overshoot();
    const outDir = outSign();
    if (over > 0 && outDir !== 0 && Math.sign(delta) === outDir) {
      delta *= 1 / (1 + over / RUBBER_BAND);
    }

    state.pos += delta;
    state.velocity = clampVelocity(delta);
    apply();
  };

  const dragEnd = () => {
    if (!state.isDown) return;
    state.isDown = false;
    viewport.classList.remove("cursor-grabbing");
    viewport.classList.add("cursor-grab");
    window.removeEventListener("mousemove", dragMove);
    window.removeEventListener("mouseup", dragEnd);
    kick();
  };

  const dragStart = (event) => {
    stopRaf();
    refreshMaxPos();
    state.isDown = true;
    state.dragMoved = false;
    state.velocity = 0;
    state.startY = getY(event);
    state.lastY = state.startY;
    viewport.classList.remove("cursor-grab");
    viewport.classList.add("cursor-grabbing");

    if (event.type === "mousedown") {
      // Prevent text-selection / native image drag; track outside viewport too.
      event.preventDefault();
      window.addEventListener("mousemove", dragMove);
      window.addEventListener("mouseup", dragEnd);
    }
  };

  viewport.addEventListener("mousedown", dragStart);
  viewport.addEventListener("touchstart", dragStart, { passive: true });
  viewport.addEventListener("touchmove", dragMove, { passive: true });
  viewport.addEventListener("touchend", dragEnd);
  viewport.addEventListener("touchcancel", dragEnd);

  viewport.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      stopRaf();
      refreshMaxPos();
      let delta = event.deltaY * WHEEL_SPEED;

      const over = overshoot();
      const outDir = outSign();
      if (over > 0 && outDir !== 0 && Math.sign(delta) === outDir) {
        delta *= 1 / (1 + over / RUBBER_BAND);
      }

      state.pos += delta;
      state.velocity = 0;
      apply();
      kick();
    },
    { passive: false }
  );

  // Suppress click (e.g. on links) if the press turned into a drag.
  viewport.addEventListener(
    "click",
    (event) => {
      if (state.dragMoved) {
        event.preventDefault();
        event.stopPropagation();
        state.dragMoved = false;
      }
    },
    true
  );

  viewport.addEventListener("dragstart", (event) => event.preventDefault());

  const onResize = () => {
    refreshMaxPos();
    if (state.pos > state.maxPos) state.pos = state.maxPos;
    if (state.pos < 0) state.pos = 0;
    apply();
  };
  window.addEventListener("resize", onResize);

  // Initial layout measurement (content may still be laying out).
  requestAnimationFrame(() => {
    refreshMaxPos();
    apply();
  });
}
