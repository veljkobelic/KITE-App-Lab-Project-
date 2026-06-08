import { fetchFromJson } from "../shared-services/fetch-service.js";

class LoadingScene extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    console.log("Starting Scene loaded");

    // html body
    this.innerHTML = `
          <div class="flex flex-col items-center justify-center h-full w-full bg-blue-ud bg-cover">
            
            <img src="assets/Images/LoadingScreen/Kite_Logo_im_Kreis.png" alt="Kite Emblem" class="pointer-events-none object-contain w-[64%] aspect-square mb-[6%]">

            <img src="assets/Images/IconsAndLogos/Logo_Kite_Lettering_White.png" alt="Kite Text" class="pointer-events-none object-contain w-[68%] h-[17%] mb-[12%]">

            <!-- White progress track -->
            <div class="w-[80cqw] h-[3cqw] bg-white rounded-full overflow-hidden">
    
              <!-- Orange progress filler (Starts at ~8% like the image) -->
              <div 
                  id="tailwind-progress-bar" 
                  class="h-full w-[8%] bg-[#f26522] transition-all duration-300 ease-out"
              ></div>
    
            </div>
          </div>
        `;
  }

  proceedToNextScene() {
    
    if (TermsConsentScene.hasLegalConsentCached()) {
      this.switchScene("start-scene");
    } else {
      this.switchScene("terms-consent-scene");
    }
  }
}

customElements.define("loading-scene", LoadingScene);
