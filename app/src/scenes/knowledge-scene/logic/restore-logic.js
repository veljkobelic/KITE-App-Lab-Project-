import { readJson, writeJson, remove, STORAGE_KEYS } from "../../../services/store-service.js";
  
// Load the left off state before the scene was switched
export function restoreState(categoryElements) {
    // Fallback
    const state = readJson(STORAGE_KEYS.knowledgeUIState, null);
    if (!state) return;

    // Check if dropdowns where open
    if(state.openCategories) {
        categoryElements.forEach((catWrapper, index) => {
            const shouldBeOpen = state.openCategories[index];
            if (shouldBeOpen) {
                const catBtn = catWrapper.firstElementChild;
                const chevron = catBtn.querySelector('img');
                const cardsWrapper = catWrapper.lastElementChild;

                cardsWrapper.classList.remove('hidden');
                cardsWrapper.classList.add('flex');
                if (chevron) chevron.src = "assets/Images/DropDown/Arrow_Down.png";
            }
        });
    }
}

// Read the current state or remove it if no restore was requested
export function readState(args, categoryElements) {
    if (args && args.restoreState) {
        restoreState(categoryElements);
    } else {
        remove(STORAGE_KEYS.knowledgeUIState);
    }
}

// Write the current state
export function writeState(state) {
    writeJson(STORAGE_KEYS.knowledgeUIState, state);
}