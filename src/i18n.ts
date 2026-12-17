export type Copy = { en?: string; de?: string };
export type Lang = "en" | "de";
export function translate(value: Copy, lang: Lang) {
  return value[lang]?.trim() || value.en?.trim() || value.de?.trim() || "";
}
export function language(locale: string): Lang {
  return locale.split("-")[0].toLowerCase() === "de" ? "de" : "en";
}
export function initialLanguage() {
  try {
    return language(localStorage.getItem("language") || navigator.language);
  } catch {
    return language(navigator.language);
  }
}
export const ui = {
  en: {
    gallery: "Gallery",
    artist: "Artist",
    contact: "Contact",
    selected: "Selected",
    works: "Works",
    close: "Close",
    prev: "Previous",
    next: "Next",
  },
  de: {
    gallery: "Galerie",
    artist: "Künstlerin",
    contact: "Kontakt",
    selected: "Ausgewählte",
    works: "Werke",
    close: "Schließen",
    prev: "Zurück",
    next: "Weiter",
  },
};
