// Tracks whether the user currently has a novel session "in progress".

/** 
A novel session is considered active while the user is inside a novel-scene
(or has navigated away from it without finishing/leaving it, e.g. into the
Settings or Legal Information scene via the in-novel header). It is cleared
when the novel ends (finished, explicitly left, or paused back to the
 selector) and as a safety net when the novel-selector becomes the active scene again.
**/
const NOVEL_SESSION_KEY = "novelSessionActive";

export function markNovelSessionStarted() {
  try {
    sessionStorage.setItem(NOVEL_SESSION_KEY, "1");
  } catch {
    // sessionStorage may be unavailable; treat as no-op
  }
}

export function markNovelSessionEnded() {
  try {
    sessionStorage.removeItem(NOVEL_SESSION_KEY);
  } catch {
    // sessionStorage may be unavailable; treat as no-op
  }
}

export function isNovelSessionActive() {
  try {
    return sessionStorage.getItem(NOVEL_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}
