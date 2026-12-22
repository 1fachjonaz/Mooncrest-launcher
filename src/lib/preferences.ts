import { createStore, useStore } from "./store";

export type Language = "de" | "en";
export type Motion = "system" | "reduced";

export interface Preferences {
  language: Language;
  motion: Motion;
}

const STORAGE_KEY = "mooncrest.preferences";

function defaults(): Preferences {
  return { language: navigator.language.toLowerCase().startsWith("de") ? "de" : "en", motion: "system" };
}

/** Stored values can be outdated or damaged, so every field is checked. */
function read(): Preferences {
  const fallback = defaults();
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    if (typeof raw !== "object" || raw === null) return fallback;
    const { language, motion } = raw as Record<string, unknown>;
    return {
      language: language === "de" || language === "en" ? language : fallback.language,
      motion: motion === "system" || motion === "reduced" ? motion : fallback.motion,
    };
  } catch (error) {
    console.warn("Preferences could not be read, using defaults.", error);
    return fallback;
  }
}

const store = createStore<Preferences>(read());

function applyToDocument({ language, motion }: Preferences) {
  document.documentElement.lang = language;
  document.documentElement.dataset.motion = motion;
}

applyToDocument(store.get());

/** Applies the change right away. Returns false if it could not be saved. */
export function updatePreferences(change: Partial<Preferences>): boolean {
  const next = { ...store.get(), ...change };
  store.set(next);
  applyToDocument(next);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch (error) {
    console.error("Preferences could not be saved.", error);
    return false;
  }
}

export function usePreferences(): Preferences {
  return useStore(store);
}
