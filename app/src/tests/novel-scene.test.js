import { describe, it, expect, afterEach } from "vitest";
import { EventResolver } from "../scenes/novel-scene/event-resolver-component.js";
import { DialogueList } from "../scenes/novel-scene/dialogue-list-component/dialogue-list-component.js";

const events = [
  { id: 1, eventType: 4, text: "Hi", nextId: 2 },
  { id: 2, eventType: 6 },
];

// Tests for the novel-scene
describe("novel-scene", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  // Archive fix (storageKey) + reset feature (choicePoints) survive pause/resume.
  it("snapshot saves and restores storageKey + choicePoints", () => {
    const cps = [{ choicesEventId: 2, choices: [], historyLength: 0 }];
    const saver = EventResolver.create("Test-Novel", events, null, true);
    saver.storageKey = "uuid-1";
    saver.currentEvent = events[1];
    saver.choicePoints = cps;

    const loader = EventResolver.create("Test-Novel", events, null, true);
    loader.loadSnapshot(saver.getSnapshot());

    expect(loader.storageKey).toBe("uuid-1");
    expect(loader.choicePoints).toEqual(cps);
    expect(loader.currentEvent.id).toBe(2);
  });

  // Reset feature: undoChoice rolls resolver state back to a saved choice point.
  it("undoChoice rolls state back to the chosen point", () => {
    const undoEvents = [{ id: 100, eventType: 6 }, { id: 200, eventType: 4, nextId: null }];
    const resolver = EventResolver.create("Test-Novel", undoEvents, null, false);
    resolver.resolveCurrentEvent = () => {}; // isolate from the async render loop
    resolver.eventHistory = [{}, {}, {}];
    resolver.currentEvent = undoEvents[1];
    resolver.choicePoints = [{ choicesEventId: 100, choices: [{ text: "A" }], historyLength: 1 }];

    resolver.undoChoice(0);

    expect(resolver.choicePoints).toHaveLength(0);
    expect(resolver.eventHistory).toHaveLength(1);
    expect(resolver.currentChoices).toEqual([{ text: "A" }]);
    expect(resolver.currentEvent.id).toBe(100);
  });

  // Reset feature: undo removes the clicked bubble and everything after it.
  it("undoToChoice removes the clicked bubble and everything after it", () => {
    const list = DialogueList.create();
    document.body.appendChild(list);
    const mc = list.messageContainer;
    const keep = document.createElement("div");
    const target = document.createElement("div");
    const after = document.createElement("div");
    mc.append(keep, target, after);

    list.undoToChoice(target);

    expect(mc.contains(keep)).toBe(true);
    expect(mc.contains(target)).toBe(false);
    expect(mc.contains(after)).toBe(false);
  });
});
