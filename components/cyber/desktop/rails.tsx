"use client";

import { useState } from "react";
import { Star, Icon, type IconName } from "@/components/primitives/icons";
import { Avatar, Eyebrow, Pill, LiveDot } from "@/components/primitives/atoms";
import { ThemeToggle } from "../ThemeToggle";
import { useProfile } from "../profile-context";
import { UI } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";
import { neon } from "@/lib/tokens";
import type { SocialLink } from "@/lib/types";
import type { DesktopPage } from "./DesktopApp";

const NAV: { key: Exclude<DesktopPage, "cover">; icon: IconName }[] = [
  { key: "dashboard", icon: "grid" },
  { key: "persona", icon: "user" },
  { key: "works", icon: "layers" },
  { key: "connect", icon: "link" },
];

const LINK_ICON: Record<SocialLink["kind"], IconName> = { insta: "insta", github: "github", mail: "mail" };
const LINK_ICON_COLOR: Record<SocialLink["kind"], string> = {
  insta: "var(--color-neon-pink)",
  github: "var(--color-txt)",
  mail: "var(--color-neon-blue)",
};

function wc(extra = "") {
  return `relative overflow-hidden rounded-[var(--radius-wc)] ${extra}`;
}

// ── LEFT RAIL ──────────────────────────────────────────────────────────────
export function LeftRail({
  lang,
  page,
  setPage,
  onLogo,
}: {
  lang: Lang;
  page: DesktopPage;
  setPage: (p: DesktopPage) => void;
  onLogo: () => void;
}) {
  const { profile } = useProfile();
  return (
    <aside className="flex h-full w-[296px] shrink-0 flex-col gap-[16px]">
      <button type="button" onClick={onLogo} className="tap flex items-center gap-[8px] px-[4px] py-[6px] font-display" style={{ fontSize: 15, color: "var(--color-txt)" }}>
        <span style={{ color: "var(--color-neon-blue)" }}>✦</span> {UI.brand}
      </button>

      {/* id card */}
      <div className={wc("flex flex-col gap-[14px] p-[18px]")} style={{ background: "var(--color-card)" }}>
        <div className="flex items-center gap-[14px]">
          <Avatar slotId={profile.avatarSlotId} src={profile.avatarImage} size={66} ring="var(--color-neon-pink)" priority />
          <div className="min-w-0">
            <div className="font-display" style={{ fontSize: 22, color: "var(--color-txt)", lineHeight: 1 }}>{profile.name}</div>
            <div className="mt-[4px] font-semibold" style={{ fontSize: 13, color: "var(--color-neon-blue)" }}>{profile.handle}</div>
          </div>
        </div>
        <Pill className="self-start whitespace-nowrap" style={{ padding: "6px 12px", background: "rgba(61,245,122,.12)", color: "var(--color-neon-green)", fontSize: 12.5 }}>
          <LiveDot color="var(--color-neon-green)" /> {tx(profile.status, lang)}
        </Pill>
        <div className="flex flex-wrap gap-[7px]">
          {profile.rolesList[lang].map((r) => (
            <span key={r} className="whitespace-nowrap rounded-full font-semibold" style={{ padding: "6px 11px", border: "1px solid var(--color-line)", color: "var(--color-text-soft)", fontSize: 12 }}>
              {r}
            </span>
          ))}
        </div>
      </div>

      {/* nav */}
      <nav className={wc("flex flex-col gap-[3px] px-[11px] py-[13px]")} style={{ background: "var(--color-card)" }}>
        <Eyebrow style={{ padding: "2px 6px 10px" }}>{tx(UI.id.menu, lang)}</Eyebrow>
        {NAV.map(({ key, icon }) => {
          const I = Icon[icon];
          const on = page === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setPage(key)}
              className={`tap flex h-[46px] w-full items-center gap-[12px] rounded-[14px] px-[14px] text-left font-semibold transition-colors ${on ? "" : "text-txt-dim hover:bg-card-2 hover:text-white"}`}
              style={{ fontSize: 15, ...(on ? { background: "var(--color-sel-bg)", color: "var(--color-sel-ink)" } : {}) }}
            >
              <I width={20} height={20} />
              <span className="whitespace-nowrap">{tx(UI.nav[key], lang)}</span>
              {on && <span className="ml-auto" style={{ fontSize: 8 }}>●</span>}
            </button>
          );
        })}
      </nav>

      {/* location */}
      <div className={wc("mt-auto p-[16px]")} style={{ background: "var(--color-card)" }}>
        <Eyebrow>{tx(UI.id.here, lang)}</Eyebrow>
        <div className="mt-[8px] flex items-center gap-[8px] font-semibold" style={{ color: "var(--color-text-soft)", fontSize: 13 }}>
          <Icon.pin width={16} height={16} style={{ color: "var(--color-neon-green)" }} />
          {tx(profile.location.label, lang)} · {profile.location.tz}
        </div>
      </div>
    </aside>
  );
}

// ── TOP BAR ────────────────────────────────────────────────────────────────
export function TopBar({
  page,
  lang,
  setLang,
}: {
  page: DesktopPage;
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  const tt = UI.top[page as keyof typeof UI.top] ?? UI.top.dashboard;
  const { profile } = useProfile();
  const first = profile.name.split(/\s+/)[0] || profile.name;
  const title = page === "dashboard" ? (lang === "cn" ? `嗨，我是${first}` : `Hey, I'm ${first}`) : tx(tt.t, lang);
  const [shared, setShared] = useState(false);
  const onShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: "Mika Chen · personaWeb", url });
        return;
      }
    } catch {
      // user cancelled or share unavailable — fall through to copy
    }
    navigator.clipboard?.writeText(url).catch(() => {});
    setShared(true);
    setTimeout(() => setShared(false), 1600);
  };
  return (
    <header className="mb-[18px] flex shrink-0 items-end justify-between gap-[16px]">
      <div className="min-w-0">
        <h1 className="font-display" style={{ fontSize: 34, color: "var(--color-txt)", lineHeight: 1 }}>{title}</h1>
        <Eyebrow style={{ display: "block", marginTop: 8 }}>{tx(tt.s, lang)}</Eyebrow>
      </div>
      <div className="flex items-center gap-[12px]">
        <ThemeToggle variant="bar" />
        <div className="flex gap-[2px] rounded-full p-[4px]" style={{ background: "var(--color-card)", border: "1px solid var(--color-line)" }}>
          {(["cn", "en"] as Lang[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              className="tap rounded-full px-[17px] py-[9px] font-bold transition-colors"
              style={{ fontSize: 13, background: lang === l ? "var(--color-sel-bg)" : "transparent", color: lang === l ? "var(--color-sel-ink)" : "var(--color-txt-dim)" }}
            >
              {l === "cn" ? "中文" : "EN"}
            </button>
          ))}
        </div>
        <button type="button" onClick={onShare} className="tap flex h-[44px] items-center gap-[8px] rounded-full px-[18px] font-semibold transition-colors" style={{ border: "1px solid var(--color-line)", background: "var(--color-card)", color: shared ? "var(--color-neon-green)" : "var(--color-txt)", fontSize: 14 }}>
          <Icon.share width={18} height={18} /> {shared ? tx(UI.shareDone, lang) : tx(UI.share, lang)}
        </button>
      </div>
    </header>
  );
}

// ── RIGHT RAIL ─────────────────────────────────────────────────────────────
export function RightRail({ lang }: { lang: Lang }) {
  const { links, commission, activity, email } = useProfile();
  return (
    <aside className="flex h-full w-[330px] shrink-0 flex-col gap-[16px]">
      {/* commission */}
      <div className={wc("p-[20px]")} style={{ background: "var(--color-neon-green)", color: "var(--color-ink)" }}>
        <Pill style={{ padding: 0, color: "var(--color-ink)", fontSize: 11.5, fontWeight: 700, letterSpacing: ".1em" }}>
          <LiveDot color="var(--color-ink)" /> {tx(UI.right.commission, lang)}
        </Pill>
        <div className="font-display" style={{ fontSize: 20, color: "var(--color-ink)", marginTop: 10, lineHeight: 1.05 }}>
          {tx(commission.slotsPhrase, lang)}
        </div>
        <a href={`mailto:${email}?subject=${encodeURIComponent("Commission request")}`} className="tap mt-[16px] inline-flex h-[44px] items-center gap-[8px] rounded-full px-[18px] font-bold no-underline" style={{ background: "var(--color-ink)", color: "var(--color-neon-green)", fontSize: 13.5, position: "relative", zIndex: 2 }}>
          {tx(UI.right.cta, lang)} <Icon.arrowUR width={17} height={17} />
        </a>
        <div className="absolute" style={{ right: -6, bottom: -6, animation: "float 5s ease-in-out infinite" }}>
          <Star size={70} color="var(--color-ink)" glow={false} />
        </div>
      </div>

      {/* links */}
      <div className={wc("p-[20px]")} style={{ background: "var(--color-card)" }}>
        <Eyebrow style={{ display: "block", marginBottom: 12 }}>{tx(UI.right.links, lang)}</Eyebrow>
        <div className="flex flex-col gap-[9px]">
          {links.map((l) => {
            const I = Icon[LINK_ICON[l.kind]];
            return (
              <a key={l.kind} href={l.href} target="_blank" rel="noreferrer" className="tap flex items-center gap-[12px] rounded-[16px] p-[11px] no-underline transition-colors hover:bg-card-3" style={{ background: "var(--color-card-2)" }}>
                <span className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[12px]" style={{ background: "var(--color-bg)", color: LINK_ICON_COLOR[l.kind] }}>
                  <I width={19} height={19} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display" style={{ fontSize: 14, color: "var(--color-txt)", lineHeight: 1 }}>{tx(l.label, lang)}</span>
                  <span className="mt-[4px] block overflow-hidden font-semibold text-ellipsis whitespace-nowrap" style={{ fontSize: 11.5, color: "var(--color-txt-dim)" }}>{tx(l.handle, lang)}</span>
                </span>
                <Icon.arrowUR width={17} height={17} style={{ color: "var(--color-txt-dim)" }} />
              </a>
            );
          })}
        </div>
      </div>

      {/* activity */}
      <div className={wc("flex min-h-0 flex-1 flex-col p-[20px]")} style={{ background: "var(--color-card)" }}>
        <div className="mb-[13px] flex items-center justify-between">
          <Eyebrow>{tx(UI.right.activity, lang)}</Eyebrow>
          <LiveDot color="var(--color-neon-pink)" />
        </div>
        <div className="flex flex-col gap-[14px]">
          {activity.map((f, i) => (
            <div key={i} className="flex items-start gap-[11px]">
              <span className="mt-[5px] shrink-0 rounded-full" style={{ width: 9, height: 9, background: neon(f.color) }} />
              <div className="min-w-0 flex-1">
                <div style={{ fontSize: 13, color: "var(--color-text-soft)", lineHeight: 1.35 }}>
                  <b style={{ color: "var(--color-txt)" }}>{f.who}</b> {tx(f.action, lang)}
                </div>
                <div style={{ fontSize: 11, color: "var(--color-txt-dim)", marginTop: 2 }}>{tx(f.time, lang)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
