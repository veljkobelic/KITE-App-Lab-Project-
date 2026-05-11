import { mountTermsAccordion } from "./term-accordion-component.js";
import { addDragScrolling } from "../../services/drag-scrolling.js";

export class TermsConsentScene extends HTMLElement {

  static LEGAL_CONSENT_STORAGE_KEY = "kite-legal-consent";

  // Set to true to always open the terms screen first (ignores cached consent)
  static DEBUG_ALWAYS_SHOW_TERMS_CONSENT = true;

  // Check if the legal consent is cached
  static hasLegalConsentCached() {
    try {
      return localStorage.getItem(TermsConsentScene.LEGAL_CONSENT_STORAGE_KEY) != null;
    } catch (_) {
      return false;
    }
  }

  // Save the legal consent
  static saveLegalConsent() {
    try {
      localStorage.setItem(TermsConsentScene.LEGAL_CONSENT_STORAGE_KEY, JSON.stringify({ v: 1 }));
    } catch (_) {
      // ignore quota / private mode
    }
  }

  async connectedCallback() {
    this.innerHTML = this.buildMarkup();

    // Get the accordion slot, checkboxes and continue button
    this.scrollContainer = this.querySelector("#terms-scroll-container");
    this.accSlot = this.querySelector("#terms-acc-root");
    this.cbTos = this.querySelector("#terms-cb-tos");
    this.cbPrivacy = this.querySelector("#terms-cb-privacy");
    this.btn = this.querySelector("#terms-continue-btn");
    if (!this.accSlot || !this.cbTos || !this.cbPrivacy || !this.btn) return;

    if (this.scrollContainer) addDragScrolling(this.scrollContainer);
    await mountTermsAccordion(this.accSlot);
    this.wireCheckboxes();
    this.wireContinueButton();
  }

  // Static markup for the consent screen (logo, accordion slot, checkboxes, WEITER)
  buildMarkup() {
    return `
      <div class="relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-blue bg-cover bg-top font-sans text-white">
        <div id="terms-scroll-container" class="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto px-[6cqw] py-[6cqw] no-scrollbar">

          <div class="flex w-full shrink-0 justify-center pt-[18cqw] pb-[6cqw]">
            <img
              src="assets/Images/IconsAndLogos/Logo_Kite_Lettering_White.png"
              alt="kite"
              class="pointer-events-none w-[24%] max-w-[100px] object-contain select-none"
            />
          </div>

          <div id="terms-acc-root" class="flex w-full shrink-0 flex-col pb-[8cqw]"></div>

          <div class="flex w-full shrink-0 flex-col gap-[4.8cqw] pb-[1cqw]">
            <label class="flex w-full cursor-pointer items-start gap-[3.2cqw] text-[3cqw] leading-snug">
              <input type="checkbox" id="terms-cb-tos" class="peer sr-only mt-[0.25cqw] shrink-0" />
              <span
                class="mt-[0.25cqw] flex h-[5.8cqw] w-[5.8cqw] shrink-0 items-center justify-center rounded-[0.2cqw] border-[0.35cqw] border-white bg-transparent peer-checked:bg-white peer-checked:[&_svg]:opacity-100"
                aria-hidden="true"
              >
                <svg
                  class="h-[3.4cqw] w-[3.4cqw] shrink-0 text-[#0b1a2d] opacity-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 12.5 10.2 17 18 7" />
                </svg>
              </span>
              <span class="select-none pt-[0.15cqw]">Ich stimme den Nutzungsbedingungen zu.</span>
            </label>
            <label class="flex w-full cursor-pointer items-start gap-[3.2cqw] text-[3cqw] leading-snug">
              <input type="checkbox" id="terms-cb-privacy" class="peer sr-only mt-[0.25cqw] shrink-0" />
              <span
                class="mt-[0.25cqw] flex h-[5.8cqw] w-[5.8cqw] shrink-0 items-center justify-center rounded-[0.2cqw] border-[0.35cqw] border-white bg-transparent peer-checked:bg-white peer-checked:[&_svg]:opacity-100"
                aria-hidden="true"
              >
                <svg
                  class="h-[3.4cqw] w-[3.4cqw] shrink-0 text-[#0b1a2d] opacity-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 12.5 10.2 17 18 7" />
                </svg>
              </span>
              <span class="select-none pt-[0.15cqw]">Ich habe die Datenschutzerklärung zur Kenntnis genommen und gesehen, dass die App KITE maximal datensparsam ist.</span>
            </label>
          </div>

          <div class="flex w-full shrink-0 flex-col items-center pt-[4.8cqw] pb-[4cqw]">
            <button
              id="terms-continue-btn"
              type="button"
              disabled
              class="flex h-[10cqw] w-[40%] max-w-[200px] shrink-0 items-center justify-center rounded-[0.6cqw] border-[0.5cqw] border-white bg-transparent text-[3cqw] font-normal uppercase tracking-wide text-white opacity-40 pointer-events-none cursor-not-allowed transition-opacity enabled:active:opacity-70"
            >
              WEITER
            </button>
          </div>

        </div>
      </div>
    `;
  }

  // Wire the checkboxes to the continue button
  wireCheckboxes() {
    this.cbTos.addEventListener("change", () => this.syncContinueButton());
    this.cbPrivacy.addEventListener("change", () => this.syncContinueButton());
    this.syncContinueButton();
  }

  // Enable WEITER only when both consent checkboxes are checked
  syncContinueButton() {
    const both = this.cbTos.checked && this.cbPrivacy.checked;
    this.btn.disabled = !both;
    this.btn.classList.toggle("opacity-40", !both);
    this.btn.classList.toggle("pointer-events-none", !both);
    this.btn.classList.toggle("cursor-not-allowed", !both);
    this.btn.classList.toggle("cursor-pointer", both);
  }

  // Wire the continue button to the navigateToIntroNovel function
  wireContinueButton() {
    this.btn.addEventListener("click", async () => {
      if (!this.cbTos.checked || !this.cbPrivacy.checked) return;
      TermsConsentScene.saveLegalConsent();
      await this.navigateToIntroNovel();
    });
  }

  // Navigate to the intro novel
  async navigateToIntroNovel() {
    const sm = document.querySelector("scene-manager");
    if (!sm) return;
    try {
      const response = await fetch("assets/json/novels.json");
      const data = await response.json();
      const einstiegNovel = data.visualNovels.find((novel) => novel.name === "Einstieg");
      sm.dispatchEvent(
        new CustomEvent("sm-switch-scene", {
          detail: {
            scene: "novel-scene",
            args: {
              novel: einstiegNovel,
              needBaseHeader: true,
            },
          },
          bubbles: true,
        }),
      );
    } catch (error) {
      console.error("Error loading novels.json:", error);
    }
  }
}

customElements.define("terms-consent-scene", TermsConsentScene);
