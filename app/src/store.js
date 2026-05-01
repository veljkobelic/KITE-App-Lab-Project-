// All the different keys for the localStorage
export const STORAGE_KEYS = {
    rememberedNovels: 'rememberedNovels',
};

// Helper function to read the JSON from the localStorage
export function readJson(storageKey, fallback) {
    let raw = null;
    try {
        raw = localStorage?.getItem(storageKey);
    } catch {
        return fallback;
    }
    if (raw == null) {
        return fallback;
    }
    try {
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}

// Helper function to write the JSON to the localStorage
export function writeJson(storageKey, value) {
    try {
        localStorage?.setItem(storageKey, JSON.stringify(value));
    } catch {
        // Error handling
    }
}


// Remove the item from the localStorage
export function remove(storageKey) {
    try {
        localStorage?.removeItem(storageKey);
    } catch {
        // Ignore 
    }
}

// Store for the remembered novels
export const rememberedNovelStore = {
    // Load the remembered novels from the localStorage
    load(validNames) {
        const key = STORAGE_KEYS.rememberedNovels;
        const valid = new Set(validNames);
        const names = readJson(key, []);
        // If the names are not an array, return an empty set
        if (!Array.isArray(names)) {
            return new Set();
        }
        return new Set(names.filter((n) => typeof n === 'string' && valid.has(n)));
    },

    // Persist the remembered novels to the localStorage
    persist(set) {
        writeJson(STORAGE_KEYS.rememberedNovels, [...set]);
    },

    // Toggle the remembered novel
    toggle(set, novelName) {
        // If the novel is already in the set, delete it
        if (set.has(novelName)) {
            set.delete(novelName);
        } else {
            set.add(novelName);
        }
        this.persist(set);
    },
};
