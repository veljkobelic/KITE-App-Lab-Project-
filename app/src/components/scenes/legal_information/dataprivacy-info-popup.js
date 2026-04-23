import { escapeHtml } from "./legal-shared.js";

// Shown when toolbar.infoText is missing (German copy from product spec)
const DEFAULT_INFO_TEXT =
  "Mit diesem Button kannst du deine App zurücksetzen. Sämtliche Daten, welche durch dein Spielen entstanden sind, werden gelöscht.";

// Modal markup; must be passed as legalPageShell(..., overlayHtml) so it sits outside the transformed scroll layer
export function renderDataprivacyInfoPopup(toolbar) {
  if (!toolbar) return "";
  const body = escapeHtml(toolbar.infoText || DEFAULT_INFO_TEXT);

  return `
    <div data-info-modal hidden aria-hidden="true" class="pointer-events-auto absolute inset-0 z-50 flex items-center justify-center p-6 bg-white/80">

      <div role="dialog" aria-modal="true" aria-labelledby="datenschutz-info-title" class="flex w-full max-w-[min(96vw,52rem)] flex-col rounded-2xl bg-[#0B1A2D] px-10 py-10 text-white shadow-2xl">

        <h2 id="datenschutz-info-title" class="mb-4 select-none text-center text-4xl font-bold tracking-widest text-white">INFORMATION</h2>

        <hr class="mb-8 border-0 border-t border-white opacity-90" />

        <p class="pt-2 select-none text-center text-3xl leading-relaxed text-white">${body}</p>

        <div class="mt-12 flex shrink-0 justify-center">
          <button type="button" data-info-ok class="min-w-[18rem] cursor-pointer select-none border-2 border-white bg-transparent px-20 py-4 text-center text-3xl font-bold tracking-wide text-white transition-opacity active:opacity-70">OK</button>
        </div>

      </div>
    </div>
  `;
}

// Wire [data-info-open] (toolbar icon) and OK; backdrop clicks do not close (only OK)
export function attachDataprivacyInfoPopup(rootEl) {
  const modal = rootEl.querySelector("[data-info-modal]");
  const openBtn = rootEl.querySelector("[data-info-open]");
  const okBtn = rootEl.querySelector("[data-info-ok]");
  if (!modal || !openBtn || !okBtn) return;

  const close = () => {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
  };

  const open = () => {
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
  };

  openBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    open();
  });
  okBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    close();
  });
}
