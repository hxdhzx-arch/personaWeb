"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ImageSlot, Equalizer, Eyebrow } from "@/components/primitives/atoms";
import { Icon } from "@/components/primitives/icons";

// "Now playing" card with a looping fake progress bar — shared by the mobile
// dashboard row and the desktop bento grid. Outer placement is controlled by
// the caller via className/style.
export function MusicCard({
  track,
  artist,
  albumSlotId,
  albumSrc,
  label,
  compact = false,
  className = "",
  style,
}: {
  track: string;
  artist: string;
  albumSlotId: string;
  albumSrc?: string;
  label: string;
  compact?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const [playing, setPlaying] = useState(true);
  const [p, setP] = useState(38);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setP((v) => (v >= 100 ? 0 : v + 0.5)), 320);
    return () => clearInterval(t);
  }, [playing]);

  const cur = "2:" + String(Math.floor((p / 100) * 48)).padStart(2, "0");
  const trackSize = compact ? 17 : 20;
  const btn = compact ? 34 : 36;

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-[var(--radius-card-lg)] ${className}`}
      style={{ background: "var(--color-neon-pink)", color: "var(--color-ink)", padding: 18, ...style }}
    >
      <div className="flex items-center justify-between">
        <Eyebrow style={{ color: "rgba(11,11,11,.6)" }}>{label}</Eyebrow>
        <Equalizer color="var(--color-ink)" />
      </div>
      <ImageSlot
        slotId={albumSlotId}
        src={albumSrc}
        aspect="1/1"
        radius={16}
        placeholder="album"
        className="w-full"
        style={{ margin: "14px 0", boxShadow: "0 8px 20px -8px rgba(0,0,0,.5)" }}
      />
      <div className="font-display" style={{ fontSize: trackSize, lineHeight: 1.05, color: "var(--color-ink)" }}>
        {track}
      </div>
      <div className="mt-[3px] font-semibold" style={{ fontSize: 12.5, color: "rgba(11,11,11,.62)" }}>
        {artist}
      </div>
      <div className="mt-auto pt-4">
        <div className="overflow-hidden rounded-[3px]" style={{ height: 5, background: "rgba(11,11,11,.22)" }}>
          <div className="h-full" style={{ width: `${p}%`, background: "var(--color-ink)" }} />
        </div>
        <div className="mt-[10px] flex items-center justify-between">
          <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(11,11,11,.6)" }}>{cur}</span>
          <button
            type="button"
            onClick={() => setPlaying((x) => !x)}
            className="tap grid place-items-center rounded-full"
            style={{ width: btn, height: btn, background: "var(--color-ink)", color: "var(--color-neon-pink)" }}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <Icon.pause width={16} height={16} /> : <Icon.play width={16} height={16} />}
          </button>
          <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(11,11,11,.6)" }}>-0:48</span>
        </div>
      </div>
    </div>
  );
}
