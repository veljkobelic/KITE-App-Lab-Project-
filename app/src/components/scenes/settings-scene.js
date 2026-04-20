class SettingsScene extends HTMLElement{


  connectedCallback() {
    console.log("Settings Scene loaded");
            this.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full w-full bg-bright bg-cover">
              <closing-header></closing-header>
              <div class="flex flex-col items-center justify-center h-full w-full px-[5%]">
                <!-- Viel Inhalt hier -->
                <img class="h-1/4 object-cover" src="assets/Images/IconsAndLogos/Icon_Settings.png"/>



                <div class="w-full h-[5%] @container select-none font-semibold text-center mb-[5%]">
                  <p class="w-full h-full text-[3cqw] text-[#14305d] tracking-semibold">
                    EINSTELLUNGEN
                  </p>
                </div>


                <div class="w-full h-[5%] @container bg-[#F5944E] rounded-[2vw] p-[1vw] font-semibold">
                  <p class="w-full h-full flex items-center text-[4.5cqw] text-white text-white tracking-semibold">
                    Audio-Optionen
                  </p>
                </div>

                <div class="w-full h-[20%] @container bg-white rounded-[2vw] p-[1vw] font-semibold mx-10">
                  <div class="w-full h-[30%] flex flex-row">
                    <img class="h-full object-cover" src="assets/Images/IconsAndLogos/Icon_Dialogue.png"/>
                    <p class="h-full flex items-center ml-[10%] text-[#14305d] text-[5cqw]">Dialoge Vorlesen</p>
                    <img class="h-full object-cover ml-auto mr-[5%]" src="assets/Images/IconsAndLogos/Icon_Settings_Inactive.png"/>
                  </div>
                  <p class="w-full text-[#14305d] text-[4cqw] font-medium tracking-wide">
                    Dieser Button schaltet die Sprachausgabe in den Visual Novels an bzw. aus. Ist die Sprachausgabe aktiviert, werden die Dialoge vertont und der Text, auf welchen du drückst, wird dir vorgelesen.
                  </p>
                </div>
                <!-- ... -->
              </div> 
              <main-footer active-scene="novel-selector"></main-footer>
            </div>
        `;
  }
}

customElements.define("settings-scene", SettingsScene);