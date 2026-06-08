// Neon color tokens as CSS custom-property references, so JS-driven styles
// (work-card accents, skill bars, tags) stay in sync with the Tailwind theme
// defined in app/globals.css.

export const NEON = {
  blue: "var(--color-neon-blue)",
  yellow: "var(--color-neon-yellow)",
  pink: "var(--color-neon-pink)",
  green: "var(--color-neon-green)",
  // "white" accent maps to primary text so it stays legible in both themes.
  white: "var(--color-txt)",
} as const;

export type NeonColor = keyof typeof NEON;

/** Resolve a neon token to its CSS color value. */
export function neon(c: NeonColor): string {
  return NEON[c];
}

export const INK = "var(--color-ink)";
export const LINE = "var(--color-line)";
