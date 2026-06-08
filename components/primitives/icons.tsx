import type { SVGProps } from "react";

// Glyph set merged from the mobile (Ic) and desktop (D) icon dictionaries.
// currentColor everywhere so callers control color via text color / style.
type IconProps = SVGProps<SVGSVGElement>;

export const Icon = {
  home: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M3 10.5 12 3l9 7.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 9.5V20h5v-5.5h4V20h5V9.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
  works: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="3" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2.1" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2.1" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2.1" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2.1" /></svg>
  ),
  user: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2.1" /><path d="M4.5 20c.8-3.8 4-6 7.5-6s6.7 2.2 7.5 6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" /></svg>
  ),
  link: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M9 15l6-6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" /><path d="M11 6.5l1.4-1.4a4 4 0 0 1 5.6 5.6L16.5 12" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" /><path d="M13 17.5 11.6 19a4 4 0 0 1-5.6-5.6L7.5 12" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" /></svg>
  ),
  grid: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="3" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.2" stroke="currentColor" strokeWidth="2" /></svg>
  ),
  layers: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><path d="m12 3 9 5-9 5-9-5 9-5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="m3 13 9 5 9-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
  ),
  arrow: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
  arrowUR: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
  back: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
  play: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 5.5v13l11-6.5z" /></svg>
  ),
  pause: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1.4" /><rect x="14" y="5" width="4" height="14" rx="1.4" /></svg>
  ),
  heart: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M12 20s-7-4.4-7-9.4A3.9 3.9 0 0 1 12 7.6 3.9 3.9 0 0 1 19 10.6c0 5-7 9.4-7 9.4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
  ),
  eye: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="2" /></svg>
  ),
  bell: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="2" /></svg>
  ),
  mail: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
  ),
  github: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.1.63-1.35-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>
  ),
  insta: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="3" width="18" height="18" rx="5.4" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="2" /><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor" /></svg>
  ),
  pin: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="2" /></svg>
  ),
  game: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="2.5" y="7" width="19" height="10" rx="5" stroke="currentColor" strokeWidth="2" /><path d="M7 11v2M6 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="16" cy="11.5" r="1.1" fill="currentColor" /><circle cx="18" cy="13.5" r="1.1" fill="currentColor" /></svg>
  ),
  copy: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><rect x="9" y="9" width="11" height="11" rx="2.6" stroke="currentColor" strokeWidth="2" /><path d="M5 15V6a2 2 0 0 1 2-2h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
  ),
  share: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="6" cy="12" r="2.4" stroke="currentColor" strokeWidth="2" /><circle cx="17" cy="6" r="2.4" stroke="currentColor" strokeWidth="2" /><circle cx="17" cy="18" r="2.4" stroke="currentColor" strokeWidth="2" /><path d="m8.2 10.8 6.6-3.4M8.2 13.2l6.6 3.4" stroke="currentColor" strokeWidth="2" /></svg>
  ),
};

export type IconName = keyof typeof Icon;

/** 8-point sparkle star — Mika's logo. */
export function Star({
  size = 120,
  color = "var(--color-neon-pink)",
  glow = true,
  className,
}: {
  size?: number;
  color?: string;
  glow?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-50 -50 100 100"
      className={className}
      style={{ filter: glow ? `drop-shadow(0 0 26px ${color})` : "none", display: "block" }}
    >
      <path
        d="M0,-50 C5,-18 18,-5 50,0 C18,5 5,18 0,50 C-5,18 -18,5 -50,0 C-18,-5 -5,-18 0,-50 Z"
        fill={color}
      />
    </svg>
  );
}

/** 4-point twinkle accent. */
export function Twinkle({ size = 16, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="-12 -12 24 24" style={{ display: "block" }}>
      <path
        d="M0,-12 C1.5,-4 4,-1.5 12,0 C4,1.5 1.5,4 0,12 C-1.5,4 -4,1.5 -12,0 C-4,-1.5 -1.5,-4 0,-12Z"
        fill={color}
      />
    </svg>
  );
}
