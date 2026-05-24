export function animationAmazed(styles, characterInfo) {
  console.log("Starting animation Amazed");
  const maxUp = 20;
  const speedFactor = 1.7;
  let frame = 0;

  const animate = () => {
    styles.forEach(style => {
      console.log("Amazed animation frame " + frame);
      style.top = `${characterInfo["positionY"] - maxUp + Math.abs(maxUp - frame*speedFactor)}cqw`;
    });
    if((++frame) <= 2*maxUp/speedFactor) {
      requestAnimationFrame(animate)
    } else {
      // Reset to derfault values
      styles.forEach(style => {
        style.top = `${characterInfo["positionY"]}cqw`
      });
    }
  }
  requestAnimationFrame(animate);
}
