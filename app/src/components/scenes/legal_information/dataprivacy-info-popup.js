import { escapeHtml } from "./legal-shared.js";

// Shown when toolbar.infoText is missing (German copy from product spec)
const DEFAULT_INFO_TEXT =
  "Mit diesem Button kannst du deine App zurücksetzen. Sämtliche Daten, welche durch dein Spielen entstanden sind, werden gelöscht.";

// Modal markup; must be passed as legalPageShell(..., overlayHtml) so it sits outside the transformed scroll layer
export function renderDataprivacyInfoPopup(toolbar) {
  if (!toolbar) return "";
  const body = escapeHtml(toolbar.infoText || DEFAULT_INFO_TEXT);

  return `
    <div data-info-modal hidden aria-hidden="true" class="pointer-events-auto absolute inset-0 z-50 flex items-center justify-center p-[2.4cqw] bg-white/80">

      <div role="dialog" aria-modal="true" aria-labelledby="datenschutz-info-title" class="flex w-full max-w-[83.2cqw] flex-col rounded-[1.6cqw] bg-[#0B1A2D] px-[4cqw] py-[4cqw] text-white shadow-2xl">

        <h2 id="datenschutz-info-title" class="mb-[1.6cqw] select-none text-center text-[3.6cqw] font-bold tracking-widest text-white">INFORMATION</h2>

        <hr class="mb-[3.2cqw] border-0 border-t-[0.1cqw] border-white opacity-90" />

        <p class="pt-[0.8cqw] select-none text-center text-[3cqw] leading-relaxed text-white">${body}</p>

        <div class="mt-[4.8cqw] flex shrink-0 justify-center">
          <button type="button" data-info-ok class="min-w-[28.8cqw] cursor-pointer select-none border-[0.2cqw] border-white bg-transparent px-[8cqw] py-[1.6cqw] text-center text-[3cqw] font-bold tracking-wide text-white transition-opacity active:opacity-70">OK</button>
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
