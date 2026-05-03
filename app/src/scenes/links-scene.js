import "../shared-components/headers/back-header.js";
import "../shared-components/footer.js";
import { addDragScrolling } from "../services/drag-scrolling.js";

class LinksScene extends HTMLElement {
  
  constructor() {
    super();
  }

  connectedCallback() {
    // 1. Haupt-Container: Nimmt die volle Höhe ein, Hintergrund ist Ihre Custom Class
    this.className = "flex flex-col w-full h-full bg-bright font-sans overflow-hidden";

    // 2. Fixierter Header
    const header = document.createElement("back-header");
    header.addEventListener('sm-back', (e) => {
        e.preventDefault();
        e.stopPropagation();
        // Routing zurück (Szene ggf. anpassen)
        this.dispatchEvent(new CustomEvent("sm-switch-scene", {
            detail: { scene : "novel-selector" }, 
            bubbles : true
        }));
    });
    this.appendChild(header);

    // 3. Scrollbarer Content-Bereich
    const scrollContainer = document.createElement('div');
    scrollContainer.id = "scroll-container";
    scrollContainer.className = "flex-1 overflow-y-auto overflow-x-hidden flex flex-col items-center w-full pb-[10cqw] no-scrollbar";

    // --- Top Section (Icon & Haupttitel) ---
    const topSection = document.createElement('div');
    topSection.className = "flex flex-col items-center justify-center mt-[8cqw] mb-[10cqw] px-[6cqw]";

    const globeIcon = document.createElement('img');
    globeIcon.src = "assets/Images/IconsAndLogos/Icon_Linklist.png";
    globeIcon.className = "w-[25cqw] max-w-[120px] mb-[4cqw] object-contain";

    const mainTitle = document.createElement('h1');
    mainTitle.innerText = "WEITERFÜHRENDE LINKS";
    mainTitle.className = "text-[#14305d] text-[4.5cqw] font-extrabold tracking-wide text-center uppercase";

    topSection.appendChild(globeIcon);
    topSection.appendChild(mainTitle);
    scrollContainer.appendChild(topSection);

    // --- Die Datenstruktur für die Links ---
    const linksData = [
      {
        title: "KITE auf Linkedin",
        desc: "Raum für Austausch, Rückmeldungen und weitere Informationen rund um die KITE App.",
        imgSrc: "assets/Images/IconsAndLogos/Linkedin-Triffuns.png",
        url: "https://www.linkedin.com/groups/16301070/",
        imgStyle: "object-cover"
      },
      {
        title: "Bundesweite Gründerinnenagentur",
        desc: "Die bga ist das zentrale Netzwerk für Gründerinnen in Deutschland. Auf dem Netzwerkportal findest du Informationen, Beratungsmöglichkeiten, Veranstaltungen und Kontakte zu Expert*innen. Ob du dich gerade in der Planung befindest oder bereits gegründet hast – die bga unterstützt dich mit Wissen, Inspiration und Vernetzung.",
        imgSrc: "assets/Images/IconsAndLogos/Logo_BGA.png",
        url: "https://www.gruenderinnenagentur.de/home",
        imgStyle: "object-contain"
      },
      {
        title: "HHN Lab für Sozioinformatik",
        desc: "Das Lab für Sozioinformatik erforscht, wie digitale Technologien unser Zusammenleben prägen – und wie sie gesellschaftlich verantwortungsvoll gestaltet werden können. In Projekten zu Themen wie KI, Gender und Partizipation entwickelt das Team praxisnahe Anwendungen, die soziale Wirkung entfalten.",
        imgSrc: "assets/Images/IconsAndLogos/logo_hhn_lab.png",
        url: "https://www.hs-heilbronn.de/de/lab-sozioinformatik",
        imgStyle: "object-contain"
      },
      {
        title: "KITE-Projektseite",
        desc: "Hier erfährst du mehr über die Hintergründe der App. KITE wurde im Rahmen eines Forschungsprojekts entwickelt, um Gründerinnen mit KI-gestütztem Feedback zu unterstützen. Ziel ist es, Barrieren im Gründungsprozess sichtbar zu machen und Wege aufzuzeigen, sie zu überwinden. Gefördert vom Bundesministerium für Bildung, Familie, Senioren, Frauen und Jugend – gemeinsam mit der Hochschule Heilbronn und der bga.",
        imgSrc: "assets/Images/IconsAndLogos/Logo_Kite.png",
        url: "https://kite-bga.de/home",
        imgStyle: "object-contain"
      }
    ];

    // --- Container für die Link-Liste ---
    const listContainer = document.createElement('div');
    listContainer.className = "flex flex-col w-full px-[6cqw] gap-[8cqw]";

    // --- Schleife zum Generieren der Einträge ---
    linksData.forEach(item => {
        const itemContainer = document.createElement('div');
        itemContainer.className = "flex flex-col gap-[2cqw]";

        // Titel
        const itemTitle = document.createElement('h2');
        itemTitle.innerText = item.title;
        itemTitle.className = "text-[#14305d] text-[4.5cqw] font-bold";
        itemContainer.appendChild(itemTitle);

        // Beschreibung
        const itemDesc = document.createElement('p');
        itemDesc.innerText = item.desc;
        itemDesc.className = "text-[#14305d] text-[3.5cqw] leading-[5.5cqw] mb-[2cqw]";
        itemContainer.appendChild(itemDesc);

        // Klickbares Bild (Anker-Tag)
        const itemLink = document.createElement('a');
        itemLink.href = item.url;
        itemLink.target = "_blank"; // Öffnet den Link im neuen Tab/Browser
        itemLink.rel = "noopener noreferrer"; // Sicherheits-Standard für externe Links
        // bg-white stellt sicher, dass Logos mit transparentem Hintergrund weiße "Karten" werden
        itemLink.className = "block w-full overflow-hidden rounded-[4cqw] shadow-lg bg-white transform transition-transform active:scale-95 aspect-[16/9] items-center justify-center";

        const itemImg = document.createElement('img');
        itemImg.src = item.imgSrc;
        itemImg.alt = `Link zu ${item.title}`;
        itemImg.className = `w-full h-full ${item.imgStyle || 'object-contain'}`;

        itemLink.appendChild(itemImg);
        itemContainer.appendChild(itemLink);

        // Eintrag zur Liste hinzufügen
        listContainer.appendChild(itemContainer);
    });

    // Liste in den Scroll-Bereich hängen, und diesen in die Hauptkomponente
    scrollContainer.appendChild(listContainer);
    this.appendChild(scrollContainer);

    addDragScrolling(this.querySelector("#scroll-container"));

    const footer = document.createElement("main-footer");
    footer.setAttribute("active-scene", "links-scene");
    this.appendChild(footer);
  }
}

customElements.define("links-scene", LinksScene);