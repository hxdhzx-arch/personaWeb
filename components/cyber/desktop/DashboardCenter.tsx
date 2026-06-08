"use client";

import { Star, Icon } from "@/components/primitives/icons";
import { Eyebrow, Sparkline, ImageSlot, ProgressBar } from "@/components/primitives/atoms";
import { MusicCard } from "../MusicCard";
import { useProfile } from "../profile-context";
import { UI } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";
import type { DesktopPage } from "./DesktopApp";

function wc(extra = "") {
  return `relative overflow-hidden rounded-[var(--radius-wc)] ${extra}`;
}

export function DashboardCenter({ lang, setPage }: { lang: Lang; setPage: (p: DesktopPage) => void }) {
  const { profile, currently, nowPlaying, latestDrop, visitors, brainNote, tools } = useProfile();
  const lit = Math.round((currently.progressPercent / 100) * 7);

  return (
    <div
      className="grid gap-[16px]"
      style={{ gridTemplateColumns: "repeat(3,1fr)", gridTemplateRows: "auto 1fr 1fr 1fr", minHeight: 600 }}
    >
      {/* vibe strip */}
      <div className={wc("flex items-center gap-[14px] px-[18px] py-[15px]")} style={{ background: "var(--color-card)", gridColumn: "1 / 3", gridRow: "1" }}>
        <span className="font-display" style={{ fontSize: 22, color: "var(--color-txt)" }}>{profile.vibe.percent}%</span>
        <div className="flex-1">
          <Eyebrow style={{ display: "block", marginBottom: 6 }}>{tx(UI.dash.vibe, lang)} · {tx(profile.vibe.label, lang)}</Eyebrow>
          <ProgressBar value={profile.vibe.percent} fill="linear-gradient(90deg,var(--color-neon-blue),var(--color-neon-green))" height={7} />
        </div>
      </div>

      {/* visitors mini */}
      <div className={wc("flex items-center justify-between px-[18px] py-[15px]")} style={{ background: "var(--color-card)", gridColumn: "3", gridRow: "1" }}>
        <Eyebrow>{tx(UI.dash.visitors, lang)}</Eyebrow>
        <span className="font-display" style={{ fontSize: 20, color: "var(--color-neon-blue)" }}>{visitors.count}</span>
      </div>

      {/* currently — blue */}
      <button
        type="button"
        onClick={() => setPage("works")}
        className={wc("tap flex flex-col p-[20px] text-left")}
        style={{ background: "var(--color-neon-blue)", color: "var(--color-ink)", gridColumn: "1 / 3", gridRow: "2" }}
      >
        <div className="flex items-start justify-between">
          <div>
            <Eyebrow style={{ color: "rgba(11,11,11,.6)" }}>{tx(UI.dash.currently, lang)}</Eyebrow>
            <div className="font-display" style={{ fontSize: 26, color: "var(--color-ink)", marginTop: 8, lineHeight: 1.05 }}>{tx(currently.title, lang)}</div>
          </div>
          <div style={{ animation: "spin-slow 14s linear infinite" }}>
            <Star size={50} color="var(--color-ink)" glow={false} />
          </div>
        </div>
        <div className="mt-auto flex items-center gap-[6px] pt-[18px]">
          {Array.from({ length: 7 }).map((_, i) => (
            <span key={i} className="flex-1 rounded-[3px]" style={{ height: 7, background: i < lit ? "var(--color-ink)" : "rgba(11,11,11,.25)" }} />
          ))}
          <span style={{ fontSize: 13, fontWeight: 700, color: "var(--color-ink)", marginLeft: 4 }}>{currently.progressPercent}%</span>
        </div>
      </button>

      {/* music — pink (tall) */}
      <MusicCard
        track={nowPlaying.track}
        artist={nowPlaying.artist}
        albumSlotId={nowPlaying.albumSlotId}
        albumSrc={nowPlaying.albumImage}
        label={tx(UI.dash.nowPlaying, lang)}
        style={{ borderRadius: "var(--radius-wc)", gridColumn: "3", gridRow: "2 / 4" }}
      />

      {/* latest — green */}
      <button
        type="button"
        onClick={() => setPage("works")}
        className={wc("tap flex flex-col p-[15px] text-left")}
        style={{ background: "var(--color-neon-green)", color: "var(--color-ink)", gridColumn: "1", gridRow: "3" }}
      >
        <Eyebrow style={{ color: "rgba(11,11,11,.6)" }}>{tx(UI.dash.latest, lang)}</Eyebrow>
        <ImageSlot slotId={latestDrop.slotId} src={latestDrop.image} radius={13} placeholder="art" className="my-[10px] w-full flex-1" style={{ minHeight: 64 }} />
        <div className="font-display" style={{ fontSize: 15, color: "var(--color-ink)", lineHeight: 1 }}>{tx(latestDrop.title, lang)}</div>
        <div className="mt-[7px] flex gap-[11px]" style={{ fontSize: 11.5, fontWeight: 700, color: "rgba(11,11,11,.62)" }}>
          <span className="flex items-center gap-[4px]"><Icon.heart width={13} height={13} /> {latestDrop.likes}</span>
          <span className="flex items-center gap-[4px]"><Icon.eye width={13} height={13} /> {latestDrop.views}</span>
        </div>
      </button>

      {/* visitors — yellow */}
      <div className={wc("flex flex-col p-[15px]")} style={{ background: "var(--color-neon-yellow)", color: "var(--color-ink)", gridColumn: "2", gridRow: "3" }}>
        <div className="flex items-baseline justify-between">
          <Eyebrow style={{ color: "rgba(11,11,11,.6)" }}>{tx(UI.dash.visitors, lang)}</Eyebrow>
          <span className="font-display" style={{ fontSize: 20, color: "var(--color-ink)" }}>{visitors.count}</span>
        </div>
        <div className="flex flex-1 items-center"><Sparkline color="var(--color-ink)" height={38} /></div>
        <div style={{ fontSize: 11.5, fontWeight: 700, color: "rgba(11,11,11,.62)" }}>{tx(visitors.delta, lang)}</div>
      </div>

      {/* note — dark */}
      <button
        type="button"
        onClick={() => setPage("persona")}
        className={wc("tap flex flex-col p-[18px] text-left")}
        style={{ background: "var(--color-card)", gridColumn: "1 / 3", gridRow: "4" }}
      >
        <div className="mb-[9px] flex items-center justify-between">
          <Eyebrow style={{ color: "var(--color-neon-pink)", whiteSpace: "nowrap" }}>✦ {tx(UI.dash.note, lang)}</Eyebrow>
          <span style={{ fontSize: 11, color: "var(--color-txt-dim)", fontWeight: 600 }}>{tx(brainNote.timeAgo, lang)}</span>
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.55, color: "var(--color-text-soft)" }}>{tx(brainNote.body, lang)}</p>
        <div className="mt-auto flex gap-[10px] pt-[10px]">
          {brainNote.tags[lang].map((x) => (
            <span key={x} className="whitespace-nowrap" style={{ fontSize: 12.5, fontWeight: 600, color: "var(--color-neon-blue)" }}>{x}</span>
          ))}
        </div>
      </button>

      {/* toolbox — yellow */}
      <div className={wc("flex flex-col p-[16px]")} style={{ background: "var(--color-neon-yellow)", color: "var(--color-ink)", gridColumn: "3", gridRow: "4" }}>
        <Eyebrow style={{ display: "block", color: "rgba(11,11,11,.6)", marginBottom: 11 }}>{tx(UI.dash.toolbox, lang)} ✦</Eyebrow>
        <div className="flex flex-wrap content-start gap-[7px]">
          {tools.map((x) => (
            <span key={x} className="rounded-full font-semibold" style={{ padding: "6px 11px", background: "var(--color-ink)", color: "var(--color-neon-yellow)", fontSize: 12 }}>{x}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
