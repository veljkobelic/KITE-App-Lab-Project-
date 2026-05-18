import { addDragScrolling } from "../../shared-services/drag-scrolling.js";
import { readJson, writeJson } from "../../shared-services/store-service.js";
import { NovelHeading } from "./novel-heading-component/novel-heading-component.js";

class ArchiveScene extends HTMLElement {

  constructor() {
    super();
    // Adding Examples
    // writeJson("archive", {
    //   entries: [
    //     {
    //       "novelName": "Eltern",
    //       "date": new Date(),
    //       "dialog" : null,
    //       "kifeedback": null
    //     },
    //     {
    //       "novelName": "Bank",
    //       "date": new Date(),
    //       "dialog" : null,
    //       "kifeedback": null
    //     }
    //   ]
    // });
  }

  async connectedCallback() {

    let response = await fetch("assets/json/novels.json");
    this.novelData = await response.json();

    console.log("Archive Scene loaded");

    this.innerHTML = `
      <div class="flex h-full w-full flex-col overflow-hidden font-sans text-[#0b1a2d]">
        <back-header class="w-full shrink-0"></back-header>
        <div class="inset-0"></div>

        <div id="scroll-container" class="z-10 flex w-full flex-1 flex-col bg-bright bg-cover px-[5cqw]">
          <div class="flex w-full flex-col items-center pt-[9cqw]">
            <img
              src="assets/Images/IconsAndLogos/Icon_GameArchive.png"
              alt="Icon_GameArchive"
              class="w-[28cqw] aspect-square object-contain"
            />
            <h1 class="select-none text-center text-[4.4cqw] font-bold tracking-tight text-[#284673]">
              SPIEL-ARCHIV
            </h1>
            <p class="pt-[7cqw] text-[3.6cqw] font-medium tracking-tight text-[#284673]">
              Hier findest du deine gespielten Dialoge und Analysen in chronologischer Reihenfoge zum Nachlesen. Du kannst sie in die Zwischenablge kopieren, um sie auch an anderer stelle zu verwenden.
            </p>
          </div>
          <div id="novel-container" class="w-full mt-[7cqw]"></div>
        </div>
        <main-footer active-scene="archive-scene"></main-footer>
      </div>
    `;

    addDragScrolling(this.querySelector('#scroll-container'));
    this.novelContainer = this.querySelector("#novel-container");

    const rawData = Object.values(readJson("archive"));
    let data = {};
    console.log(rawData);
    rawData.forEach(element => {
      if(element.completed == false) {
        return;
      }
      const novelName = element.novelName;
      console.log(element);
      if(data[novelName] == null) {
        data[novelName] = [];
      }
      delete element["novelName"];
      data[novelName].push(element);
    });
    console.log(data);
    this.instanceData = data;
    Object.entries(this.instanceData).forEach(([key, value]) => {
      console.log(key);
      console.log(value);
      const heading = NovelHeading.create(this.novelData.visualNovels.find((element) => element.name == key), value);
      this.novelContainer.appendChild(heading);
    });
  }
}
customElements.define("archive-scene", ArchiveScene);