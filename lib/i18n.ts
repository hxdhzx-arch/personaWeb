// Bilingual primitives shared by the data layer and UI strings.
// P0 keeps every user-facing value as {en, cn} so the desktop language
// toggle works today and the mobile shell can adopt CN later for free.

export type Lang = "en" | "cn";

export type Localized = { en: string; cn: string };

/** Resolve a localized value (or a plain string) for the active language. */
export function tx(value: Localized | string, lang: Lang): string {
  return typeof value === "string" ? value : value[lang];
}
