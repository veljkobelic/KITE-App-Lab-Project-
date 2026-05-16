const heading_size = 4.5;

export class DateHeading extends HTMLElement {

  static create(novelData, instanceData) {
    console.log(novelData);
    console.log(instanceData);
    const element = document.createElement("date-heading");
    element.novelData = novelData;
    element.instanceData = instanceData;
    element.load();
    return element;
  }

  connectedCallback() {
    console.log("DEBUG: Heading Connected");
  }

  load() {
    this.formatDate();
    this.classList = "flex flex-col w-full mt-[1cqw]";
    this.innerHTML = `
      <div 
        id="date-heading"
        class="w-full h-[${2*heading_size}cqw] flex flex-row items-center justify-center p-4 text-center text-white text-[3.5cqw]"
        style="
          background-color: ${this.novelData['novelColor']};
          clip-path: polygon(0cqw ${heading_size}cqw, ${heading_size}cqw 0cqw, ${90 - heading_size}cqw 0cqw, 90cqw ${heading_size}cqw, ${90 - heading_size}cqw ${2*heading_size}cqw, ${heading_size}cqw ${2* heading_size}cqw);
        "
      >
        <span class="ml-[3cqw]">${this.formattedDate}</span>
        <img id="arrow-img" src="assets/Images/DropDown/Arrow_Left.png" class="w-[6cqw] h-[6cqw] mr-[4cqw] ml-auto"/>
      </div>
      <div id="content-container"></div>
    `;
    this.contentContainer = this.querySelector('#content-container');
    this.dateHeading = this.querySelector('#date-heading');
    this.arrowImg = this.querySelector('#arrow-img');

    this.dateHeading.addEventListener("click", () => {
      if(this.contentContainer.childNodes.length === 0) {
        this.arrowImg.src = "assets/Images/DropDown/Arrow_Down.png"
        this.contentContainer.innerHTML = "TEST";
      } else {
        this.arrowImg.src = "assets/Images/DropDown/Arrow_Left.png";
        this.contentContainer.replaceChildren();
      }
    });
  }

  formatDate() {
    console.log(this.instanceData['date'])
    const date = new Date(this.instanceData['date']);

    // 1. Get the short weekday in German (e.g., "Sa")
    const weekday = new Intl.DateTimeFormat('de-DE', { weekday: 'short' }).format(date);

    // 2. Get the date component (e.g., "16.05.2026")
    const dateStr = new Intl.DateTimeFormat('de-DE', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    }).format(date);

    // 3. Get the time component (e.g., "10:24")
    const timeStr = new Intl.DateTimeFormat('de-DE', { 
      hour: '2-digit', 
      minute: '2-digit', 
      hour12: false 
    }).format(date);

    // 4. Combine them with the pipe character
    const customFormat = `${weekday} | ${dateStr} | ${timeStr}`;

    this.formattedDate = customFormat; 
    // Output: Sa | 16.05.2026 | 10:24

  }
}
customElements.define("date-heading", DateHeading);