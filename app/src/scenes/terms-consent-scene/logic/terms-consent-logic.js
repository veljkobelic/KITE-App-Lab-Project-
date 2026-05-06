export const LEGAL_CONSENT_STORAGE_KEY = "kite-legal-consent";

/** Set to `true` to always open the terms screen first (ignores cached consent). */
export const DEBUG_ALWAYS_SHOW_TERMS_CONSENT = true;

/** Short hint when a row is expanded — full legal texts live in „Rechtliche Informationen“. */
const ACCORDION_ROWS = [
  {
    label: "Nutzungsbedingungen",
    body:
      "Die ausführlichen Nutzungsbedingungen kannst du nach dem Start in der App unter „Rechtliche Informationen“ öffnen.",
  },
  {
    label: "Datenschutzerklärung",
    body:
      "Die ausführliche Datenschutzerklärung kannst du nach dem Start in der App unter „Rechtliche Informationen“ öffnen.",
  },
  {
    label: "Impressum",
    body: "Das Impressum kannst du nach dem Start in der App unter „Rechtliche Informationen“ öffnen.",
  },
];

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function hasLegalConsentCached() {
  try {
    return localStorage.getItem(LEGAL_CONSENT_STORAGE_KEY) != null;
  } catch (_) {
    return false;
  }
}

export function saveLegalConsent() {
  try {
    localStorage.setItem(LEGAL_CONSENT_STORAGE_KEY, JSON.stringify({ v: 1 }));
  } catch (_) {
    // ignore quota / private mode
  }
}

function buildAccordionItem(label, bodyText) {
  return `
    <details data-terms-acc class="w-full border-b border-white/25 [&_summary::-webkit-details-marker]:hidden">
      <summary
        class="flex w-full cursor-pointer select-none list-none items-center justify-between gap-[3cqw] py-[3.2cqw] pr-[0.5cqw] text-left text-[3.2cqw] font-medium text-white outline-none [&::-moz-list-bullet]:hidden"
      >
        <span>${escapeHtml(label)}</span>
        <span
          data-terms-chevron
          class="inline-block shrink-0 text-[4cqw] leading-none text-white transition-transform duration-200"
          style="transform:rotate(0deg)"
          aria-hidden="true"
          >›</span
        >
      </summary>
      <div class="pb-[3.6cqw] pt-[0.6cqw]">
        <p class="text-[2.85cqw] leading-snug text-white/85">${escapeHtml(bodyText)}</p>
      </div>
    </details>
  `;
}

function buildAccordionHtml() {
  return ACCORDION_ROWS.map((row) => buildAccordionItem(row.label, row.body)).join("");
}

function attachChevronSync(root) {
  root.querySelectorAll("details[data-terms-acc]").forEach((detail) => {
    const chevron = detail.querySelector("[data-terms-chevron]");
    if (!chevron) return;

    const sync = () => {
      chevron.style.transform = detail.open ? "rotate(90deg)" : "rotate(0deg)";
    };
    detail.addEventListener("toggle", sync);
    sync();
  });
}

async function navigateToIntroNovel() {
  const sm = document.querySelector("scene-manager");
  if (!sm) return;
  try {
    const response = await fetch("assets/json/novels.json");
    const data = await response.json();
    const einstiegNovel = data.visualNovels.find((novel) => novel.name === "Einstieg");
    sm.dispatchEvent(
      new CustomEvent("sm-switch-scene", {
        detail: {
          scene: "novel-scene",
          args: {
            novel: einstiegNovel,
            needBaseHeader: true,
          },
        },
        bubbles: true,
      }),
    );
  } catch (error) {
    console.error("Error loading novels.json:", error);
  }
}

/** @param {HTMLElement} sceneRoot */
export function initTermsConsentScene(sceneRoot) {
  const accSlot = sceneRoot.querySelector("#terms-acc-root");
  const cbTos = sceneRoot.querySelector("#terms-cb-tos");
  const cbPrivacy = sceneRoot.querySelector("#terms-cb-privacy");
  const btn = sceneRoot.querySelector("#terms-continue-btn");

  if (!accSlot || !cbTos || !cbPrivacy || !btn) return;

  accSlot.innerHTML = buildAccordionHtml();
  attachChevronSync(accSlot);

  const syncButton = () => {
    const both = cbTos.checked && cbPrivacy.checked;
    btn.disabled = !both;
    btn.classList.toggle("opacity-40", !both);
    btn.classList.toggle("pointer-events-none", !both);
    btn.classList.toggle("cursor-not-allowed", !both);
    btn.classList.toggle("cursor-pointer", both);
  };

  cbTos.addEventListener("change", syncButton);
  cbPrivacy.addEventListener("change", syncButton);
  syncButton();

  btn.addEventListener("click", async () => {
    if (!cbTos.checked || !cbPrivacy.checked) return;
    saveLegalConsent();
    await navigateToIntroNovel();
  });
}
