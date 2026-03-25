class NovelScene extends HTMLElement {
  
  constructor() {
    super();
  }

  async connectedCallback() {
    let response = await fetch("../../assets/novels.json");
    let data = await response.json();
    let novels = data['visualNovels'];
    this.novels = novels;
    console.log(this.novels);
    console.log(typeof this.novels);


    let novel = novels[0];

    console.log(novel);

    let events = novel['novelEvents'];
    let event = events[0];
    while(true) {
      console.log(event['id']);
      if(!event['nextId']) {
        break;
      }
      for(let i = 0; i < events.length; i++) {
        if(events[i]['id'] === event['nextId']) {
          event = events[i];
          break;
        }
      }
    }
  }
}

customElements.define("novel-scene", NovelScene);

