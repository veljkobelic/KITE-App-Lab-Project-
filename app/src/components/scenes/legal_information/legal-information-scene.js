import "../../headers/back-header.js";
import "../../footer.js";

// Legal hub: entry point with links to Impressum, Datenschutz, Nutzungsbedingungen (native scroll).

class LegalInformationScene extends HTMLElement {
  connectedCallback() {
    // Static layout + footer; buttons dispatch sm-switch-scene for the router
    this.innerHTML = `
      <div class="relative flex h-full min-h-0 w-full flex-col overflow-hidden font-sans text-[#0b1a2d]">
        <div class="pointer-events-none absolute inset-0 bg-bright bg-cover"></div>
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 to-transparent"></div>

        <div class="relative z-10 flex min-h-0 w-full flex-1 flex-col">
          <back-header class="w-full shrink-0"></back-header>

          <div class="min-h-0 flex-1 w-full overflow-y-auto no-scrollbar">
            <div class="flex w-full flex-col items-center gap-8 px-24 py-9 pb-48">

              <div class="flex w-full flex-col items-center gap-4">
                <img
                  src="assets/Images/IconsAndLogos/Icon_Legal_Big.png"
                  alt=""
                  width="240"
                  height="240"
                  class="h-64 w-64 object-contain pointer-events-none select-none"
                />
                <h1 class="select-none text-center text-5xl font-bold tracking-tight text-[#284673]">
                  Rechtliche Informationen
                </h1>
              </div>

              <div class="flex w-full flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm mb-20 mt-20">
                <div class="flex min-h-[200px] w-full items-center justify-center overflow-hidden rounded-xl bg-white">
                  <img
                    src="assets/Images/IconsAndLogos/Logo_Sponsor.png"
                    class="max-h-120 w-full object-contain pointer-events-none select-none"
                  />
                </div>
              </div>

              <div class="flex w-full flex-col gap-10">
                <button id="btn-impressum" type="button" class="w-full cursor-pointer select-none border-0 bg-[#142b52] py-8 text-center text-3xl font-bold uppercase tracking-wide text-white shadow-sm transition-opacity active:opacity-70">
                  Impressum
                </button>
                <button id="btn-datenschutz" type="button" class="w-full cursor-pointer select-none border-0 bg-[#142b52] py-8 text-center text-3xl font-bold uppercase tracking-wide text-white shadow-sm transition-opacity active:opacity-70">
                  Datenschutz
                </button>
                <button id="btn-nutzung" type="button" class="w-full cursor-pointer select-none border-0 bg-[#142b52] py-8 text-center text-3xl font-bold uppercase tracking-wide text-white shadow-sm transition-opacity active:opacity-70">
                  Nutzungsbedingungen
                </button>
              </div>

              <div class="w-full select-none pb-2 text-center text-3xl font-medium text-[#0b1a2d]/70">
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
    // Bubble composed sm-switch-scene so the app shell can change the active scene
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
