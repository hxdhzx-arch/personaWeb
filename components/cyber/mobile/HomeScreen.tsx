"use client";

import { Star, Icon } from "@/components/primitives/icons";
import { Avatar, Eyebrow, Sparkline, ProgressBar, ImageSlot } from "@/components/primitives/atoms";
import { MusicCard } from "../MusicCard";
import { useProfile } from "../profile-context";
import { UI } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";
import type { MobilePage } from "./MobileApp";

export function HomeScreen({ lang, setPage }: { lang: Lang; setPage: (p: MobilePage) => void }) {
  const { profile, currently, nowPlaying, latestDrop, visitors, brainNote } = useProfile();
  const lit = Math.round((currently.progressPercent / 100) * 7);
  const first = profile.name.split(/\s+/)[0] || profile.name;

  return (
    <div className="px-[18px] pt-[22px] pb-[120px]">
      {/* header */}
      <div className="mb-[18px] flex items-start justify-between">
        <div>
          <Eyebrow style={{ display: "block", marginBottom: 7, whiteSpace: "nowrap" }}>
            {tx(UI.top.dashboard.s, lang)}
          </Eyebrow>
          <h1 className="font-display" style={{ fontSize: 34, color: "var(--color-txt)", lineHeight: 0.92 }}>
            {lang === "cn" ? `嗨，我是${first}` : `Hi, I'm ${first}`} <span style={{ color: "var(--color-neon-blue)" }}>✦</span>
          </h1>
        </div>
        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            onClick={() => setPage("connect")}
            className="tap relative grid h-[42px] w-[42px] place-items-center rounded-full"
            style={{ border: "1px solid var(--color-line)", background: "var(--color-card)", color: "var(--color-txt)" }}
            aria-label="Notifications"
          >
            <Icon.bell width={20} height={20} />
            <span className="absolute right-[10px] top-[8px] rounded-full" style={{ width: 8, height: 8, background: "var(--color-neon-pink)" }} />
          </button>
          <button type="button" className="tap" onClick={() => setPage("profile")} aria-label="Profile">
            <Avatar slotId={profile.avatarSlotId} src={profile.avatarImage} size={46} ring="var(--color-neon-blue)" priority />
          </button>
        </div>
      </div>

      {/* vibe meter */}
      <div className="mb-[14px] flex items-center gap-[12px]">
        <span className="font-display" style={{ fontSize: 20, color: "var(--color-txt)" }}>{profile.vibe.percent}%</span>
        <div className="flex-1">
          <Eyebrow style={{ display: "block", marginBottom: 5, fontSize: 10 }}>
            {tx(UI.dash.vibe, lang)} · {tx(profile.vibe.label, lang)}
          </Eyebrow>
          <ProgressBar value={profile.vibe.percent} fill="linear-gradient(90deg,var(--color-neon-blue),var(--color-neon-green))" />
        </div>
      </div>

      {/* NOW status — big blue */}
      <div className="tap mb-[11px] rounded-[var(--radius-card-lg)] p-[18px]" style={{ background: "var(--color-neon-blue)", color: "var(--color-ink)" }}>
        <div className="flex items-start justify-between">
          <div>
            <Eyebrow style={{ color: "rgba(11,11,11,.6)" }}>{tx(UI.dash.currently, lang)}</Eyebrow>
            <div className="font-display" style={{ fontSize: 22, color: "var(--color-ink)", marginTop: 6, lineHeight: 1.05 }}>
              {tx(currently.title, lang)}
            </div>
          </div>
          <div style={{ animation: "spin-slow 14s linear infinite" }}>
            <Star size={48} color="var(--color-ink)" glow={false} />
          </div>
        </div>
        <div className="mt-[14px] flex items-center gap-[6px]">
          {Array.from({ length: 7 }).map((_, i) => (
            <span key={i} className="flex-1 rounded-[3px]" style={{ height: 6, background: i < lit ? "var(--color-ink)" : "rgba(11,11,11,.25)" }} />
          ))}
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--color-ink)", marginLeft: 4 }}>{currently.progressPercent}%</span>
        </div>
      </div>

      {/* row: music | (latest + visitors) */}
      <div className="mb-[11px] flex gap-[11px]">
        <MusicCard
          compact
          className="min-w-0 flex-1"
          style={{ minHeight: 248 }}
          track={nowPlaying.track}
          artist={nowPlaying.artist}
          albumSlotId={nowPlaying.albumSlotId}
          albumSrc={nowPlaying.albumImage}
          label={tx(UI.dash.nowPlaying, lang)}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-[11px]">
          {/* latest — green */}
          <button
            type="button"
            onClick={() => setPage("works")}
            className="tap flex flex-1 flex-col rounded-[var(--radius-card-lg)] p-[14px] text-left"
            style={{ background: "var(--color-neon-green)", color: "var(--color-ink)" }}
          >
            <Eyebrow style={{ color: "rgba(11,11,11,.6)" }}>{tx(UI.dash.latest, lang)}</Eyebrow>
            <ImageSlot slotId={latestDrop.slotId} src={latestDrop.image} aspect="3/2" radius={13} placeholder="art" className="my-[9px] w-full" />
            <div className="font-display" style={{ fontSize: 14, color: "var(--color-ink)", lineHeight: 1 }}>
              {tx(latestDrop.title, lang)}
            </div>
            <div className="mt-[6px] flex gap-[10px]" style={{ fontSize: 11, fontWeight: 700, color: "rgba(11,11,11,.62)" }}>
              <span className="flex items-center gap-[3px]"><Icon.heart width={13} height={13} /> {latestDrop.likes}</span>
              <span className="flex items-center gap-[3px]"><Icon.eye width={13} height={13} /> {latestDrop.views}</span>
            </div>
          </button>
          {/* visitors — yellow */}
          <div className="rounded-[var(--radius-card-lg)] p-[14px]" style={{ background: "var(--color-neon-yellow)", color: "var(--color-ink)" }}>
            <div className="flex items-baseline justify-between">
              <Eyebrow style={{ color: "rgba(11,11,11,.6)" }}>{tx(UI.dash.visitors, lang)}</Eyebrow>
              <span className="font-display" style={{ fontSize: 18, color: "var(--color-ink)" }}>{visitors.count}</span>
            </div>
            <div className="mt-[6px]"><Sparkline color="var(--color-ink)" /></div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(11,11,11,.62)" }}>{tx(visitors.delta, lang)}</div>
          </div>
        </div>
      </div>

      {/* mini blog / notes */}
      <button
        type="button"
        onClick={() => setPage("profile")}
        className="tap mb-[11px] w-full rounded-[var(--radius-card-lg)] p-[16px] text-left"
        style={{ background: "var(--color-card)", border: "1px solid var(--color-line)" }}
      >
        <div className="mb-[9px] flex items-center justify-between">
          <Eyebrow style={{ color: "var(--color-neon-pink)" }}>✦ {tx(UI.dash.note, lang)}</Eyebrow>
          <span style={{ fontSize: 11, color: "var(--color-txt-dim)", fontWeight: 600 }}>{tx(brainNote.timeAgo, lang)}</span>
        </div>
        <p style={{ fontSize: 14.5, lineHeight: 1.5, color: "var(--color-text-soft)" }}>{tx(brainNote.body, lang)}</p>
        <div className="mt-[12px] flex gap-[8px]">
          {brainNote.tags[lang].map((t) => (
            <span key={t} style={{ fontSize: 12, fontWeight: 600, color: "var(--color-neon-blue)" }}>{t}</span>
          ))}
        </div>
      </button>

      {/* what's new pill */}
      <button
        type="button"
        onClick={() => setPage("connect")}
        className="tap flex h-14 w-full items-center justify-between rounded-full pl-[22px] pr-2"
        style={{ border: "1px solid var(--color-line)", background: "var(--color-card)", color: "var(--color-txt)" }}
      >
        <span style={{ fontWeight: 600, fontSize: 15 }}>
          {tx(UI.dash.whatsNew, lang)} <span style={{ color: "var(--color-neon-pink)" }}>(3)</span>
        </span>
        <span className="grid h-[42px] w-[42px] place-items-center rounded-full" style={{ background: "var(--color-sel-bg)", color: "var(--color-sel-ink)" }}>
          <Icon.arrow width={20} height={20} />
        </span>
      </button>
    </div>
  );
}
