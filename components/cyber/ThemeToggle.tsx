"use client";

import { useEffect, useState } from "react";

type Theme = "cyber" | "warm";

// Flips the global `data-theme` attribute on <html>, which swaps every design
// token (see app/globals.css). No component logic changes — purely visual.
export function ThemeToggle({ variant = "bar" }: { variant?: "bar" | "glass" }) {
  const [theme, setTheme] = useState<Theme>("cyber");

  useEffect(() => {
    const t = (document.documentElement.getAttribute("data-theme") as Theme) || "cyber";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the theme set by the no-flash inline script after mount
    setTheme(t);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "cyber" ? "warm" : "cyber";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("mika.theme", next);
    } catch {
      // storage unavailable — theme still applies for the session
    }
    setTheme(next);
  };

  const glyph = theme === "cyber" ? "☀" : "✦";
  const label = theme === "cyber" ? "Warm" : "Cyber";

  if (variant === "glass") {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={`Switch to ${label} theme`}
        className="tap flex items-center gap-[6px] rounded-full px-[12px] py-[7px] font-bold"
        style={{ background: "rgba(16,16,16,.9)", border: "1px solid rgba(255,255,255,.14)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", color: "#fff", fontSize: 12 }}
      >
        <span aria-hidden>{glyph}</span> {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${label} theme`}
      className="tap flex h-[44px] items-center gap-[8px] rounded-full px-[16px] font-semibold"
      style={{ border: "1px solid var(--color-line)", background: "var(--color-card)", color: "var(--color-txt)", fontSize: 14 }}
    >
      <span aria-hidden>{glyph}</span> {label}
    </button>
  );
}
