// Styling classes for the consent checkbox box
const BOX_CLASSES =
  "mt-[0.25cqw] flex h-[5.8cqw] w-[5.8cqw] shrink-0 items-center justify-center " +
  "rounded-[0.2cqw] border-[0.35cqw] border-white bg-transparent " +
  "peer-checked:bg-white peer-checked:[&_svg]:opacity-100";

// Styling classes for the consent checkbox checkmark
const CHECK_SVG_CLASSES = "h-[3.4cqw] w-[3.4cqw] shrink-0 text-[#0b1a2d] opacity-0";

// Build the consent checkbox HTML
export function buildConsentCheckbox({ id, label }) {
  return `
    <label class="flex w-full cursor-pointer items-start gap-[3.2cqw] text-[3cqw] leading-snug">
      <input type="checkbox" id="${id}" class="peer sr-only" />
      <span class="${BOX_CLASSES}" aria-hidden="true">
        <svg class="${CHECK_SVG_CLASSES}" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 12.5 10.2 17 18 7" />
        </svg>
      </span>
      <span class="select-none pt-[0.15cqw]">${label}</span>
    </label>
  `;
}
