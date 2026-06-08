import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./icons";

// ── ImageSlot ────────────────────────────────────────────────────────────
// P0 replacement for the prototype's <image-slot> web component (which needed
// the omelette runtime). Renders a styled placeholder and keeps `slotId` as a
// data attribute so real user images can be wired in later (next/image).
export function ImageSlot({
  slotId,
  src,
  aspect,
  radius = 12,
  circle = false,
  placeholder,
  sizes = "(max-width: 1280px) 50vw, 33vw",
  priority = false,
  className = "",
  style,
}: {
  slotId: string;
  /** Real image URL; when omitted a styled placeholder renders instead. */
  src?: string;
  aspect?: string;
  radius?: number | string;
  circle?: boolean;
  placeholder?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const borderRadius = circle ? "50%" : typeof radius === "number" ? `${radius}px` : radius;
  return (
    <div
      data-slot={slotId}
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        aspectRatio: aspect,
        borderRadius,
        background: src ? "#161616" : "repeating-linear-gradient(135deg, #1b1b1b 0 14px, #1f1f1f 14px 28px)",
        color: "var(--color-txt-dim)",
        ...style,
      }}
    >
      {src ? (
        <Image
          src={src}
          alt={placeholder || ""}
          fill
          sizes={sizes}
          priority={priority}
          // SVG placeholders bypass the optimizer; real raster uploads get optimized.
          unoptimized={src.endsWith(".svg")}
          style={{ objectFit: "cover" }}
        />
      ) : (
        <>
          <Icon.works width={28} height={28} style={{ opacity: 0.28, position: "absolute" }} />
          {placeholder ? (
            <span className="relative px-2 text-center font-semibold" style={{ fontSize: 11, letterSpacing: ".02em", opacity: 0.85 }}>
              {placeholder}
            </span>
          ) : null}
        </>
      )}
    </div>
  );
}

// ── Avatar ───────────────────────────────────────────────────────────────
export function Avatar({
  slotId,
  src,
  size = 44,
  ring,
  priority = false,
}: {
  slotId: string;
  src?: string;
  size?: number;
  ring?: string;
  priority?: boolean;
}) {
  return (
    <ImageSlot
      slotId={slotId}
      src={src}
      circle
      priority={priority}
      sizes={`${size}px`}
      className="shrink-0"
      style={{
        width: size,
        height: size,
        boxShadow: ring ? `0 0 0 2px ${ring}` : "0 0 0 1px var(--color-line)",
      }}
    />
  );
}

// ── LiveDot ──────────────────────────────────────────────────────────────
export function LiveDot({ color, size = 9 }: { color: string; size?: number }) {
  return (
    <span
      className="inline-block rounded-full"
      style={{ width: size, height: size, background: color, animation: "pulse-dot 1.8s ease-in-out infinite" }}
    />
  );
}

// ── Equalizer ────────────────────────────────────────────────────────────
export function Equalizer({ color }: { color: string }) {
  const delays = [0, 0.15, 0.3, 0.45, 0.2];
  return (
    <div className="flex items-end gap-[3px]" style={{ height: 18, color }}>
      {delays.map((d, i) => (
        <span
          key={i}
          className="w-[3px] rounded-[2px]"
          style={{ background: "currentColor", animation: `eq 0.9s ease-in-out infinite`, animationDelay: `-${d}s` }}
        />
      ))}
    </div>
  );
}

// ── Sparkline ────────────────────────────────────────────────────────────
export function Sparkline({ color, height = 40 }: { color: string; height?: number }) {
  return (
    <svg viewBox="0 0 120 44" width="100%" height={height} preserveAspectRatio="none" style={{ display: "block" }}>
      <polyline
        points="0,34 14,30 26,32 38,20 50,24 62,10 74,16 86,6 98,12 110,4 120,8"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ── Eyebrow ──────────────────────────────────────────────────────────────
export function Eyebrow({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`font-bold uppercase ${className}`}
      style={{ fontSize: 11, letterSpacing: ".16em", color: "var(--color-txt-dim)", ...style }}
    >
      {children}
    </span>
  );
}

// ── Pill ─────────────────────────────────────────────────────────────────
export function Pill({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[7px] rounded-full font-semibold leading-none ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

// ── Chip (filter) ────────────────────────────────────────────────────────
export function Chip({
  active,
  onClick,
  children,
  height = 34,
}: {
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
  height?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="tap inline-flex shrink-0 items-center gap-[6px] whitespace-nowrap rounded-full px-[14px] font-semibold transition-colors"
      style={{
        height,
        fontSize: 13,
        border: "1px solid var(--color-line)",
        background: active ? "var(--color-sel-bg)" : "var(--color-card)",
        color: active ? "var(--color-sel-ink)" : "var(--color-txt)",
        borderColor: active ? "var(--color-sel-bg)" : "var(--color-line)",
      }}
    >
      {children}
    </button>
  );
}

// ── ProgressBar ──────────────────────────────────────────────────────────
export function ProgressBar({
  value,
  fill,
  track = "var(--color-card-2)",
  height = 6,
}: {
  value: number;
  fill: string;
  track?: string;
  height?: number;
}) {
  return (
    <div className="overflow-hidden rounded-[4px]" style={{ height, background: track }}>
      <div className="h-full rounded-[4px]" style={{ width: `${value}%`, background: fill }} />
    </div>
  );
}

// ── StatBox ──────────────────────────────────────────────────────────────
export function StatBox({ n, label, color = "var(--color-txt)" }: { n: string; label: string; color?: string }) {
  return (
    <div className="flex-1 text-center">
      <div className="font-display" style={{ fontSize: 22, color }}>{n}</div>
      <div className="mt-[2px] font-semibold" style={{ fontSize: 11, color: "var(--color-txt-dim)" }}>
        {label}
      </div>
    </div>
  );
}

// ── NowCard (currently playing/based small card) ───────────────────────────
export function NowCard({
  label,
  value,
  color,
  icon,
}: {
  label: string;
  value: string;
  color: string;
  icon: IconName;
}) {
  const I = Icon[icon];
  return (
    <div
      className="flex min-w-0 flex-1 flex-col gap-2 rounded-[var(--radius-card-lg)] p-[13px]"
      style={{ background: "var(--color-card)", border: "1px solid var(--color-line)" }}
    >
      <div
        className="grid place-items-center rounded-[10px]"
        style={{ width: 32, height: 32, background: color, color: "var(--color-ink)" }}
      >
        <I width={18} height={18} />
      </div>
      <div className="min-w-0">
        <Eyebrow style={{ fontSize: 9.5 }}>{label}</Eyebrow>
        <div
          className="mt-[3px] overflow-hidden font-semibold text-ellipsis whitespace-nowrap"
          style={{ fontSize: 13.5, color: "var(--color-txt)", lineHeight: 1.2 }}
        >
          {value}
        </div>
      </div>
    </div>
  );
}
