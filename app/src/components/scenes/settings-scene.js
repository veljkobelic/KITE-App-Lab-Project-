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
              <div class="flex flex-col items-center justify-center overflow-x-hidden overflow-y-scroll no-scrollbar h-[80%] w-full px-[5%]">
                <!-- Viel Inhalt hier -->
                <img class="h-[30cqw] object-cover" src="assets/Images/IconsAndLogos/Icon_Settings.png"/>
                <p class="font-semibold w-full text-center text-[5cqw] text-[#14305d] tracking-semibold mb-[5%]">
                  EINSTELLUNGEN
                </p>


                <div class="w-full h-[10cqw] bg-[#F5944E] rounded-[2cqw] p-[1cqw] font-semibold mb-[3cqw] flex items-center text-[4cqw] text-white text-white tracking-semibold">
                  Audio-Optionen
                </div>

                <div class="w-full h-[40cqw] bg-white rounded-[2cqw] p-[2cqw] font-semibold mb-[3cqw]">
                  <div class="w-full h-[12cqw] flex flex-row">
                    <img class="h-full object-cover scale-50" src="assets/Images/IconsAndLogos/Icon_Dialogue.png"/>
                    <p class="h-full flex items-center text-[#14305d] text-[5cqw]">Dialoge Vorlesen</p>
                    <img id="dialogue-switch" class="h-full object-cover ml-auto mr-[5%]" src="assets/Images/IconsAndLogos/Icon_Settings_Inactive.png"/>
                  </div>
                  <p class="w-full text-[#14305d] text-[3cqw] font-medium tracking-wide">
                    Dieser Button schaltet die Sprachausgabe in den Visual Novels an bzw. aus. Ist die Sprachausgabe aktiviert, werden die Dialoge vertont und der Text, auf welchen du drückst, wird dir vorgelesen.
                  </p>
                </div>
                
                
                <div class="w-full h-[70cqw] bg-white rounded-[2cqw] p-[2cqw] font-semibold mb-[5cqw]">
                  <div class="w-full h-[15cqw] flex flex-row">
                    <img class="h-full object-cover scale-50" src="assets/Images/IconsAndLogos/Icon_Soundeffect.png"/>
                    <p class="h-full flex items-center text-[#14305d] text-[5cqw]">Sounds aktivieren</p>
                    <img id="sound-switch" class="h-full object-cover ml-auto mr-[5%]" src="assets/Images/IconsAndLogos/Icon_Settings_Inactive.png"/>
                  </div>
                  <p class="w-full text-[#14305d] text-[3cqw] font-medium tracking-wide">
                    Hier kannst du Soundeffekte der gesammten App aktivieren und ihre Laudstärke steuern, unabhängig von der Vorleselautstärke
                  </p>
                  <p class="w-full text-[#14305d] text-[3cqw] font-medium tracking-wide">
                    Hinweis: Ist die Systemlautstärke auf 0 gestellt, oder der Stumm-Modus von iOS-Geräten aktiv, sind die Soundeffekte nicht hörbar.
                  </p>


                  <div class="w-full h-[15cqw] flex items-center">
                    <!-- Linkes Bild (klein) -->
                    <img 
                      src="assets/Images/IconsAndLogos/Icon_Soundeffect.png" 
                      alt="Leise" 
                      class="h-[5cqw] object-contain"
                    />

                  <!-- Das Elternelement definiert den Container-Typ -->
                  <div class="[container-type:inline-size] w-full h-[5cqw] mx-[20cqw]">
                    
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value="80"
                      class="w-full h-full appearance-none slider"
                    >
                  </div>

                    <!-- Rechtes Bild (groß) -->
                    <img 
                      src="assets/Images/IconsAndLogos/Icon_Soundeffect.png" 
                      alt="Laut" 
                      class="h-[10cqw] object-contain"
                    />
                  </div>

                </div>

                <div class="w-full h-[10cqw] bg-[#F5944E] rounded-[2cqw] p-[1cqw] font-semibold mb-[3cqw] flex items-center text-[4cqw] text-white text-white tracking-semibold">
                  Textdarstellung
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