export class PersonPopUp extends HTMLElement {
  static create(config) {
    const popUp = document.createElement("person-pop-up");
    if (config) {
      popUp.config = config;
    }
    return popUp;
  }

  connectedCallback() {
    if (!this.config) {
      console.error("PersonPopUp: config was not provided!");
      return;
    }
    this.buildUI();
    this.toggle(this.config.initiallyVisible === true);
  }

  /**
   * The config is an object that contains the following properties:
   * - novelColor: The color of the novel
   * - title: The title of the pop-up
   * - infoText: The info text of the pop-up
   * - descriptions: The descriptions of the pop-up
   * - buttons: The buttons of the pop-up
   * - overlayClass: The class of the overlay
   * - modalWidth: The width of the modal
   */
  buildUI() {
    const {
      novelColor,
      title,
      infoText,
      descriptions = [],
      buttons = [],
      overlayClass = "absolute inset-0 bg-black/50 z-[100] hidden transition-opacity duration-300",
      modalWidth = "w-[80%]",
      btnContainerClass = "grid grid-cols-2 gap-[2.5cqw] mt-[2cqw]",
    } = this.config;

    this.overlay = document.createElement("div");
    this.overlay.className = overlayClass;

    const wrapper = document.createElement("div");
    wrapper.className = `absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 relative flex flex-col items-center gap-0 ${modalWidth}`;

    const personImg = document.createElement("img");
    personImg.src = "assets/Images/PopUp/Person_PopUp.png";
    personImg.alt = "";
    personImg.className =
      "relative z-0 block w-[75%] shrink-0 translate-y-[3cqw] -mb-[7cqw] object-contain pointer-events-none";

    const modal = document.createElement("div");
    modal.className =
      "relative z-10 w-full text-white rounded-t-[3cqw] rounded-b-[3cqw] p-[6cqw] flex flex-col gap-[4cqw] font-sans";
    modal.style.backgroundColor = novelColor;

    // Create the title element if there is a title
    if (title) {
      const titleEl = document.createElement("h2");
      titleEl.innerText = title;
      titleEl.className = "text-[3cqw] mb-[5cqw]";
      modal.appendChild(titleEl);
    }

    // Create the info text element
    if (infoText) {
      const infoEl = document.createElement("p");
      infoEl.className = "text-[3cqw] leading-relaxed mb-[8cqw]";
      infoEl.innerText = infoText;
      modal.appendChild(infoEl);
    }

    // Create the descriptions if there are any
    if (descriptions.length > 0) {
      const descContainer = document.createElement("div");
      descContainer.className = "flex flex-col gap-[1.5cqw] text-[3cqw] leading-snug";
      descriptions.forEach((desc) => {
        const p = document.createElement("p");
        p.className = "my-0";
        p.innerHTML = `<span class="font-bold">${desc.label}</span>${desc.text}`;
        descContainer.appendChild(p);
      });
      modal.appendChild(descContainer);
    }

    // Create the button container
    const btnContainer = document.createElement("div");
    btnContainer.className = btnContainerClass;

    buttons.forEach(({ text, isPrimary, onClick, className }) => {
      btnContainer.appendChild(this.createButton(text, isPrimary, onClick, novelColor, className));
    });

    modal.appendChild(btnContainer);
    wrapper.appendChild(personImg);
    wrapper.appendChild(modal);
    this.overlay.appendChild(wrapper);
    this.appendChild(this.overlay);
  }

  // Create a button element
  createButton(text, isPrimary, onClick, novelColor, className) {
    const btn = document.createElement("button");
    btn.innerText = text;
    if (className) {
      btn.className = className;
      if (isPrimary) {
        btn.style.color = novelColor;
      }
    } else if (isPrimary) {
      btn.className =
        "py-[1.6cqw] px-[0.8cqw] rounded-[0.6cqw] font-bold text-[2.6cqw] text-center border-[0.3cqw] border-white bg-white";
      btn.style.color = novelColor;
    } else if (!className) {
      btn.className =
        "py-[1.6cqw] px-[0.8cqw] rounded-[0.6cqw] font-bold text-[2.6cqw] text-center border-[0.3cqw] text-white border-white bg-transparent";
    }
    btn.addEventListener("click", onClick);
    return btn;
  }

  // Toggle the visibility of the pop-up
  toggle(show) {
    if (!this.overlay) return;
    if (show) {
      this.overlay.classList.remove("hidden");
      this.overlay.classList.add("block");
    } else {
      this.overlay.classList.add("hidden");
      this.overlay.classList.remove("block");
    }
  }
}

customElements.define("person-pop-up", PersonPopUp);
