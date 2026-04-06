class DialogueList extends HTMLElement {
  
  constructor() {
    super();
  }

  connectedCallback() {
    this.renderMessageBox();

    this.scrollContainer = this.querySelector('.scroll-container');
    this.messageContainer = this.querySelector('.message-container');
    this.choiceContainer = this.querySelector('.choice-container');
  }

  renderMessageBox() {
    this.innerHTML = `
      <div class="scroll-container no-scrollbar h-full w-full overflow-y-auto scroll-smooth flex flex-col p-5">
        <div class="message-container flex flex-col p-5 gap-4 shrink-0"></div>
        <div class="choice-container flex flex-col gap-2.5 p-5 empty:hidden shrink-0"></div>
      </div>
    `;
  }

  // Provide input variable to distinguish between message sender to adjust message color and position (left/right)
  showMessage(text, isUser = false) {
    const messageBox = document.createElement('div');
    const baseClasses = "max-w-[80%] leading-relaxed text-white p-4 rounded-lg text-base text-left transition-all duration-300 opacity-0 translate-y-2";

    if(isUser) {
      messageBox.className = `${baseClasses} self-end bg-[#0d264f] rounded-lg`;
    } else {
      messageBox.className = `${baseClasses} self-start bg-cyan-700 rounded-lg`;
    }

    messageBox.textContent = text;
    this.messageContainer.appendChild(messageBox);

    requestAnimationFrame(() => {
        messageBox.classList.remove('opacity-0', 'translate-y-2');
        this.scrollToBottom();
    });
  }

  showChoices(arrayOfChoices) {
    this.choiceContainer.innerHTML = '';

    arrayOfChoices.forEach((choiceObj, index) => {
      const choiceButton = document.createElement('button');

      choiceButton.className = "bg-white border-2 border-gray-300 p-4 rounded-lg text-base cursor-pointer transition-colors duration-200 hover:bg-gray-100 text-left";

      choiceButton.textContent = choiceObj.text;

      choiceButton.addEventListener('click', () => {
        this.handleChoiceSelection(index, choiceObj.text);
      });

      this.choiceContainer.appendChild(choiceButton);
    });
    this.scrollToBottom();  
  }

  handleChoiceSelection(index, text) {
    this.choiceContainer.innerHTML = '';
    this.showMessage(text, true);
    // Maybe change the information which is passed to the event listener 
    const event = new CustomEvent('user-confirmation', {
      detail: { choiceIndex: index },
      bubbles: true,
    });
    this.dispatchEvent(event);
  }

  scrollToBottom() {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this.scrollContainer.scrollTop = this.scrollContainer.scrollHeight;
      });
    })
  }
}


customElements.define("dialogue-list", DialogueList);
