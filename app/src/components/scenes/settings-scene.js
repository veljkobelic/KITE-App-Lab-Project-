class SettingsScene extends HTMLElement{


  dialogueSwitch;
  soundsSwitch;

  constructor() {
    super();
  }

  connectedCallback() {



    console.log("Settings Scene loaded");
            this.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full w-full bg-bright bg-cover">
              <back-header></back-header>
              <div class="flex flex-col items-center justify-center overflow-x-hidden overflow-y-scroll no-scrollbar  h-[80%] w-full px-[5%]">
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

                <div class="w-full h-[25%] @container bg-white rounded-[2vw] p-[1vw] font-semibold mx-10">
                  <div class="w-full h-[40%] flex flex-row">
                    <img class="h-full object-cover scale-50" src="assets/Images/IconsAndLogos/Icon_Dialogue.png"/>
                    <p class="h-full flex items-center text-[#14305d] text-[5cqw]">Dialoge Vorlesen</p>
                    <img id="dialogue-switch" class="h-full object-cover ml-auto mr-[5%]" src="assets/Images/IconsAndLogos/Icon_Settings_Inactive.png"/>
                  </div>
                  <p class="w-full text-[#14305d] text-[4cqw] font-medium tracking-wide">
                    Dieser Button schaltet die Sprachausgabe in den Visual Novels an bzw. aus. Ist die Sprachausgabe aktiviert, werden die Dialoge vertont und der Text, auf welchen du drückst, wird dir vorgelesen.
                  </p>
                </div>
                
                
                <div class="w-full h-[25%] @container bg-white rounded-[2vw] p-[1vw] font-semibold mx-10">
                  <div class="w-full h-[40%] flex flex-row">
                    <img class="h-full object-cover scale-50" src="assets/Images/IconsAndLogos/Icon_Soundeffect.png"/>
                    <p class="h-full flex items-center text-[#14305d] text-[5cqw]">Dialoge Vorlesen</p>
                    <img id="sound-switch" class="h-full object-cover ml-auto mr-[5%]" src="assets/Images/IconsAndLogos/Icon_Settings_Inactive.png"/>
                  </div>
                  <p class="w-full text-[#14305d] text-[4cqw] font-medium tracking-wide">
                    Hier kannst du Soundeffekte der gesammten App aktivieren und ihre Laudstärke steuern, unabhängig von der Vorleselautstärke
                  </p>
                  <p class="w-full text-[#14305d] text-[4cqw] font-medium tracking-wide">
                    Hinweis: Ist die Systemlautstärke auf 0 gestellt, oder der Stumm-Modus von iOS-Geräten aktiv, sind die Soundeffekte nicht hörbar.
                  </p>


                  <div class="w-full h-[30%] flex items-center">
                  <!-- Linkes Bild (klein) -->
                  <img 
                    src="assets/Images/IconsAndLogos/Icon_Soundeffect.png" 
                    alt="Leise" 
                    class="h-full object-contain"
                  />

                  <!-- Slider Container -->
                  <div class="w-full flex items-center">
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value="80"
                      class="w-full h-1 bg-[#0f172a] appearance-none cursor-pointer rounded-full
                            /* Chrome & Safari */
                            [&::-webkit-slider-thumb]:appearance-none 
                            [&::-webkit-slider-thumb]:h-5 
                            [&::-webkit-slider-thumb]:w-5 
                            [&::-webkit-slider-thumb]:rounded-full 
                            [&::-webkit-slider-thumb]:bg-[#0f172a]
                            /* Firefox */
                            [&::-moz-range-thumb]:h-5 
                            [&::-moz-range-thumb]:w-5 
                            [&::-moz-range-thumb]:rounded-full 
                            [&::-moz-range-thumb]:bg-[#0f172a] 
                            [&::-moz-range-thumb]:border-none"
                    >
                  </div>

                  <!-- Rechtes Bild (groß) -->
                  <img 
                    src="assets/Images/IconsAndLogos/Icon_Soundeffect.png" 
                    alt="Laut" 
                    class="h-full object-contain"
                  />
                </div>


                </div>

              </div> 
              <main-footer></main-footer>
            </div>
        `;

        this.dialogueSwitch = this.querySelector("#dialogue-switch");
        this.soundsSwitch = this.querySelector("#sound-switch");

        this.dialogueSwitch.src = "assets/Images/IconsAndLogos/Icon_Settings_Inactive.png";
        this.soundsSwitch.src = "assets/Images/IconsAndLogos/Icon_Settings_Active.png";
  }
}

customElements.define("settings-scene", SettingsScene);