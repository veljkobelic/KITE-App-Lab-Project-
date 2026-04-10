class DialogueList extends HTMLElement {
  
  constructor() {
    super();
    this.renderQueue = Promise.resolve();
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
        <div class="message-container mt-auto flex flex-col gap-4 shrink-0"></div>
        <div class="choice-container flex flex-col gap-2.5 p-5 empty:hidden shrink-0"></div>
      </div>
    `;
  }

  async showMessage(text, isUser = false, characterId) {
    this.renderQueue = this.renderQueue.then(() => {
      return new Promise((resolve) => {
        const messageBox = document.createElement('div');
        const baseClasses = "leading-relaxed text-white p-5 rounded-2xl text-3xl text-left transition-all duration-300 opacity-0 translate-y-2 grid ease-out scale-95";

        if(isUser || characterId == 1) {
          console.log("ID -> " + characterId);
          messageBox.className = `${baseClasses} max-w-[90%] self-end bg-[#0c447f]`;
        } else if(characterId >= 5 && characterId <= 12) {
          console.log("ID -> " + characterId);
          messageBox.className = `${baseClasses} max-w-[90%] self-start bg-[#393a39]`;
        } else {
          messageBox.className = `${baseClasses} w-full self-center bg-[#0e7f90]`;
        }

        const invisibleBox = document.createElement('span');
        invisibleBox.className = "invisible col-start-1 row-start-1";
        invisibleBox.textContent = text;

        const typewriterBox = document.createElement('span');
        typewriterBox.className = "col-start-1 row-start-1";
        typewriterBox.textContent = '';

        messageBox.appendChild(invisibleBox);
        messageBox.appendChild(typewriterBox);
        this.messageContainer.appendChild(messageBox);

        requestAnimationFrame(() => {
            messageBox.classList.remove('opacity-0', 'translate-y-2', 'scale-95');
            messageBox.classList.add('opacity-100', 'translate-y-0', 'scale-100');
            this.scrollToBottom();

            let charIndex = 0;
            const typeInterval = setInterval(async () => {
            if (charIndex < text.length) {
              typewriterBox.textContent += text.charAt(charIndex);
              charIndex++;
            } else {
              clearInterval(typeInterval);
              await new Promise(r => setTimeout(r, 1000));
              resolve();
            }
          }, 25);
        });
      })
    })
    return this.renderQueue;
  }

  showChoices(arrayOfChoices) {
    this.renderQueue = this.renderQueue.then(() => {
      return new Promise((resolve) => {
        this.choiceContainer.innerHTML = '';

        arrayOfChoices.forEach((choiceObj, index) => {
          const choiceButton = document.createElement('button');

          choiceButton.className = "overflow-hidden relative group scale-95 animate-breathe bg-white p-5 rounded-2xl text-3xl cursor-pointer transition-colors duration-200 hover:bg-gray-100 text-left";
          choiceButton.innerHTML = `<span class="relative z-10 transition-colors duration-300">${choiceObj.text}</span>`;

          choiceButton.addEventListener('click', async (e) => {
            const allButtons = this.choiceContainer.querySelectorAll('button');
            allButtons.forEach(btn => {
              btn.disabled = true;
              btn.classList.remove('animate-breathe');
            });
            
            const fillCircle = document.createElement('div');
            fillCircle.className = "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 rounded-full bg-[#0c447f] transition-all duration-500 ease-out z-0";
            choiceButton.appendChild(fillCircle);

            const textSpan = choiceButton.querySelector('span');
            textSpan.classList.add('text-white');

            requestAnimationFrame(() => {
              fillCircle.classList.remove('w-0', 'h-0');
              fillCircle.classList.add('w-[250%]', 'aspect-square');
            });

            await new Promise(r => setTimeout(r, 1000));
            
            this.handleChoiceSelection(index, choiceObj.text);
          });

          this.choiceContainer.appendChild(choiceButton);
        });
        this.scrollToBottom(); 
        resolve();
      })
    }) 
    return this.renderQueue;
  }

  async handleChoiceSelection(index, text) {
    this.choiceContainer.innerHTML = '';
    await this.showMessage(text, true);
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
