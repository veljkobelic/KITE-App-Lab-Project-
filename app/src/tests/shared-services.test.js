import { describe, it, expect, beforeEach } from "vitest";
import {
  newNovelInfo,
  addDialogChoice,
  setCompletedFlag,
  truncateDialogChoices,
  getNovelInfo,
} from "../shared-services/progress-tracking-service.js";

// Tests for the progress-tracking-service
describe("progress-tracking-service", () => {
  beforeEach(() => localStorage.clear());

  // Archive fix: a premature finish stores where it stopped.
  it("setCompletedFlag records a premature finish and its event id", () => {
    const uuid = newNovelInfo("Test-Novel");
    setCompletedFlag(uuid, 7, true);
    expect(getNovelInfo(uuid)).toMatchObject({ completed: true, isPremature: true, lastEventId: 7 });
  });

  // Reset-dialogue feature: undoing a choice trims the saved choices.
  it("truncateDialogChoices trims the saved choices", () => {
    const uuid = newNovelInfo("Test-Novel");
    [0, 1, 2].forEach((c) => addDialogChoice(uuid, c));
    truncateDialogChoices(uuid, 1);
    expect(getNovelInfo(uuid).dialog).toEqual([0]);
  });
});
