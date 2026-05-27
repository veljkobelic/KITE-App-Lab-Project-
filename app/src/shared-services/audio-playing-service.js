export function playAudio(audioFileName) {
  const sound = new Audio(`assets/AudioResources/${audioFileName}.wav`);
  sound.play();
}