import { initTermsConsentScene } from "./logic/terms-consent-logic.js";

class TermsConsentScene extends HTMLElement {
  connectedCallback() {
    console.log("Terms consent scene loaded");

    this.innerHTML = `
      <div class="relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-blue-ud bg-cover font-sans text-white">
        <div class="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto px-[6cqw] py-[6cqw] no-scrollbar">

          <div class="flex w-full shrink-0 justify-center pb-[8cqw]">
            <img
              src="assets/Images/IconsAndLogos/Logo_Kite_Lettering_White.png"
              alt="kite"
              class="pointer-events-none w-[70%] max-w-[280px] object-contain select-none"
            />
          </div>

          <div id="terms-acc-root" class="flex w-full shrink-0 flex-col pb-[8cqw]"></div>

          <div class="flex w-full shrink-0 flex-col gap-[4.8cqw] pb-[10cqw]">
            <label class="flex w-full cursor-pointer items-start gap-[3.2cqw] text-[3cqw] leading-snug">
              <input
                id="terms-cb-tos"
                type="checkbox"
                class="terms-consent-checkbox mt-[0.25cqw] h-[5.8cqw] w-[5.8cqw] shrink-0 cursor-pointer appearance-none rounded-[0.2cqw] border-[0.35cqw] border-white bg-transparent outline-none checked:border-white checked:bg-white focus:outline-none focus:ring-0"
              />
              <span class="select-none pt-[0.15cqw]">Ich stimme den Nutzungsbedingungen zu.</span>
            </label>
            <label class="flex w-full cursor-pointer items-start gap-[3.2cqw] text-[3cqw] leading-snug">
              <input
                id="terms-cb-privacy"
                type="checkbox"
                class="terms-consent-checkbox mt-[0.25cqw] h-[5.8cqw] w-[5.8cqw] shrink-0 cursor-pointer appearance-none rounded-[0.2cqw] border-[0.35cqw] border-white bg-transparent outline-none checked:border-white checked:bg-white focus:outline-none focus:ring-0"
              />
              <span class="select-none pt-[0.15cqw]">Ich habe die Datenschutzerklärung zur Kenntnis genommen und gesehen, dass die App KITE maximal datensparsam ist.</span>
            </label>
          </div>

          <div class="mt-auto flex w-full shrink-0 flex-col items-center pb-[4cqw]">
            <button
              id="terms-continue-btn"
              type="button"
              disabled
              class="flex h-[11.2cqw] w-[72%] max-w-[320px] shrink-0 items-center justify-center rounded-[0.6cqw] border-[0.5cqw] border-white bg-transparent text-[3cqw] font-normal uppercase tracking-wide text-white opacity-40 pointer-events-none cursor-not-allowed transition-opacity enabled:active:opacity-70"
            >
              WEITER
            </button>
          </div>

        </div>
      </div>
    `;

    initTermsConsentScene(this);
  }
}

customElements.define("terms-consent-scene", TermsConsentScene);
