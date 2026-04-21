import "../../headers/back-header.js";
import "../../footer.js";

class LegalInformationScene extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="relative flex flex-col w-full h-full min-h-0 overflow-hidden font-sans text-[#0b1a2d]">
        <div class="pointer-events-none absolute inset-0 bg-bright bg-cover"></div>
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 to-transparent"></div>

        <div class="relative z-10 flex flex-col flex-1 min-h-0 w-full">
          <back-header class="w-full shrink-0"></back-header>

          <div class="flex-1 min-h-0 w-full overflow-y-auto no-scrollbar">
            <div class="flex flex-col items-center w-full max-w-md mx-auto px-6 py-10 gap-8 pb-48">

              <div class="flex flex-col items-center gap-4 w-full">
                <img
                  src=""
                  alt=""
                  width="160"
                  height="160"
                  class="w-40 h-40 object-contain pointer-events-none select-none"
                />
                <h1 class="text-2xl font-bold tracking-tight text-center select-none">
                  Rechtliche Informationen
                </h1>
              </div>

              <div class="w-full bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col gap-4">
                <span class="text-xl font-bold">Gefördert vom:</span>
                <div class="w-full flex items-center justify-center rounded-xl overflow-hidden bg-white">
                  <img
                    src=""
                    alt=""
                    width="640"
                    height="360"
                    class="w-full max-h-48 object-contain pointer-events-none select-none"
                  />
                </div>
              </div>

              <div class="flex flex-col w-full gap-4 mt-2">
                <button id="btn-impressum" type="button" class="w-full h-15 flex items-center justify-center bg-[#0b1a2d] text-white font-bold text-lg tracking-widest rounded-lg active:opacity-70 transition-opacity uppercase">
                  Impressum
                </button>

                <button id="btn-datenschutz" type="button" class="w-full h-15 flex items-center justify-center bg-[#0b1a2d] text-white font-bold text-lg tracking-widest rounded-lg active:opacity-70 transition-opacity uppercase">
                  Datenschutz
                </button>

                <button id="btn-nutzung" type="button" class="w-full h-15 flex items-center justify-center bg-[#0b1a2d] text-white font-bold text-lg tracking-widest rounded-lg active:opacity-70 transition-opacity uppercase">
                  Nutzungsbedingungen
                </button>
              </div>

              <div class="w-full text-center text-sm font-medium opacity-60 pb-4">
                Version: 1.5.1
              </div>

            </div>
          </div>
        </div>

        <main-footer active-scene="novel-selector"></main-footer>
      </div>
    `;

    this.setupEvents();
  }

  setupEvents() {
    const btnImpressum = this.querySelector("#btn-impressum");
    const btnDatenschutz = this.querySelector("#btn-datenschutz");
    const btnNutzung = this.querySelector("#btn-nutzung");

    const dispatchSwitch = (sceneName) => {
      this.dispatchEvent(
        new CustomEvent("sm-switch-scene", {
          detail: { scene: sceneName },
          bubbles: true,
          composed: true,
        })
      );
    };

    if (btnImpressum) btnImpressum.onclick = () => dispatchSwitch("imprint-scene");
    if (btnDatenschutz) btnDatenschutz.onclick = () => dispatchSwitch("dataprivacy-scene");
    if (btnNutzung) btnNutzung.onclick = () => dispatchSwitch("tos-scene");
  }
}

customElements.define("legal-information-scene", LegalInformationScene);
