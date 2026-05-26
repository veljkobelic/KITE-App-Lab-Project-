import { loadAppSettings } from "./app-settings-session-service.js";

// Convert slider value (0–100) to cqw font size (matches settings example text formula)
export function typeSizeToCqw(typeSize) {
  return 3 + Number(typeSize) / 50;
}

// Apply persisted user font size as CSS variable on document root
export function applyUserFontSize() {
  const { typeSize } = loadAppSettings();
  document.documentElement.style.setProperty(
    "--user-font-size",
    `${typeSizeToCqw(typeSize)}cqw`,
  );
}
