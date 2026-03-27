class DummyScrollingDisplay extends HTMLElement {
  
  constructor() {
    super();
  }

  connectedCallback() {
    console.log("Scrolling Display connected")
  }

  showMessage(message) {
    console.log(message);
  }



  showChoices(choices) {
    choices.forEach(element => {
      console.log(element['text']);
    });

    // Get the parent element (NovelScene)
    const novelScene = this.parentNode;

    // Dispatch the user-confirmation event after a 2-second delay
    setTimeout(() => {
      const event = new CustomEvent('user-confirmation', { detail: 1 }); // Replace 0 with the actual choice
      novelScene.dispatchEvent(event);
    }, 2000);
  }
  
}

customElements.define("scrolling-display", DummyScrollingDisplay);
