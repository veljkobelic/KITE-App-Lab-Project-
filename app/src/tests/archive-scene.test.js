import { describe, it, expect } from "vitest";
import { DateHeading } from "../scenes/archive-scene/novel-heading-component/date-heading-component/date-heading-component.js";

const novelData = {
  novelColor: "#000000",
  novelEvents: [
    { id: 1, eventType: 4, character: 5, text: "Hallo", nextId: 2 },
    { id: 2, eventType: 5, text: "Option A", onChoice: 10, nextId: 3 },
    { id: 3, eventType: 6 },
    { id: 10, eventType: 4, character: 5, text: "A-Pfad", nextId: 50 },
    { id: 50, eventType: 10 },
  ],
};

function makeHeading(instanceData) {
  const el = document.createElement("date-heading");
  el.novelData = novelData;
  el.instanceData = instanceData;
  return el;
}

// Tests for the archive-scene
describe("archive-scene – DateHeading.createDialog", () => {
  // Archive bug fix: a premature run stops at lastEventId with an abort message.
  it("stops at lastEventId and appends the abort message when premature", () => {
    const html = makeHeading({ dialog: [0], isPremature: true, lastEventId: 10 }).createDialog();
    expect(html).toContain("A-Pfad");
    expect(html).toContain("Das Gespräch wurde vorzeitig beendet.");
  });

  // Archive bug fix: a missing choice index no longer crashes rendering.
  it("does not crash when a choice index is missing", () => {
    const heading = makeHeading({ dialog: [], isPremature: false });
    expect(() => heading.createDialog()).not.toThrow();
  });
});
