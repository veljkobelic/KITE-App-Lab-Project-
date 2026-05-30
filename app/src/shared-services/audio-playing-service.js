import { loadAppSettings } from "./app-settings-session-service.js";
import { readJson } from "./store-service.js";

export function playAudio(audioFileName) {
  const settings = loadAppSettings()
 
  if(settings.soundsActive) {
    const sound = new Audio(`assets/AudioResources/${audioFileName}.wav`);
    sound.volume = settings.soundVolume / 100;
    sound.play();
    console.log("Playing Sound " + audioFileName);
  }
}
