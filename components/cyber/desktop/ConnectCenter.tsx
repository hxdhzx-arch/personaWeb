"use client";

import { useState, type FormEvent } from "react";
import { Star, Icon, type IconName } from "@/components/primitives/icons";
import { Pill, LiveDot } from "@/components/primitives/atoms";
import { useProfile } from "../profile-context";
import { UI } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";
import { neon } from "@/lib/tokens";
import type { SocialLink } from "@/lib/types";

function wc(extra = "") {
  return `relative overflow-hidden rounded-[var(--radius-wc)] ${extra}`;
}

const LINK_ICON: Record<SocialLink["kind"], IconName> = { insta: "insta", github: "github", mail: "mail" };

export function ConnectCenter({ lang }: { lang: Lang }) {
  const { links, commission, email } = useProfile();
  const [copied, setCopied] = useState(false);
  const [msg, setMsg] = useState("");
  const [entries, setEntries] = useState<string[]>([]);
  const copy = () => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  const sign = (e: FormEvent) => {
    e.preventDefault();
    const t = msg.trim();
    if (!t) return;
    setEntries((prev) => [t, ...prev].slice(0, 6));
    setMsg("");
  };

  return (
    <div className="pb-[8px]">
      {/* banner */}
      <div className={wc("mb-[16px] flex items-center justify-between p-[22px]")} style={{ background: "var(--color-neon-green)", color: "var(--color-ink)" }}>
        <div>
          <Pill style={{ padding: 0, color: "var(--color-ink)", fontSize: 12, fontWeight: 700, letterSpacing: ".08em", marginBottom: 8 }}>
            <LiveDot color="var(--color-ink)" /> {tx(UI.connect.banner, lang)}
          </Pill>
          <div className="font-display" style={{ fontSize: 24, color: "var(--color-ink)" }}>{tx(commission.slotsPhrase, lang)}</div>
        </div>
        <div style={{ animation: "float 5s ease-in-out infinite" }}>
          <Star size={64} color="var(--color-ink)" glow={false} />
        </div>
      </div>

      {/* link cards */}
      <div className="mb-[16px] grid gap-[14px]" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
        {links.map((l) => {
          const dark = l.color !== "card";
          const ink = dark ? "var(--color-ink)" : "var(--color-txt)";
          const bg = l.color === "card" ? "var(--color-card)" : neon(l.color);
          const I = Icon[LINK_ICON[l.kind]];
          return (
            <a key={l.kind} href={l.href} target="_blank" rel="noreferrer" className={wc("tap flex flex-col gap-[14px] p-[20px] no-underline")} style={{ background: bg, border: dark ? "none" : "1px solid var(--color-line)", minHeight: 150 }}>
              <span className="grid h-[50px] w-[50px] place-items-center rounded-[15px]" style={{ background: dark ? "rgba(11,11,11,.14)" : "var(--color-card-2)", color: ink }}>
                <I width={26} height={26} />
              </span>
              <div className="mt-auto">
                <div className="font-display" style={{ fontSize: 18, color: ink }}>{tx(l.label, lang)}</div>
                <div className="mt-[5px] overflow-hidden font-semibold text-ellipsis whitespace-nowrap" style={{ fontSize: 12.5, color: dark ? "rgba(11,11,11,.6)" : "var(--color-txt-dim)" }}>{tx(l.handle, lang)}</div>
              </div>
              <Icon.arrowUR width={20} height={20} style={{ position: "absolute", top: 20, right: 20, color: ink, opacity: 0.8 }} />
            </a>
          );
        })}
      </div>

      {/* guestbook + copy */}
      <div className="grid gap-[14px]" style={{ gridTemplateColumns: "1.2fr 1fr" }}>
        <div className={wc("p-[20px]")} style={{ background: "var(--color-neon-yellow)", color: "var(--color-ink)" }}>
          <div className="font-display" style={{ fontSize: 18, color: "var(--color-ink)", marginBottom: 6 }}>{tx(UI.connect.guestTitle, lang)}</div>
          <p className="mb-[14px] font-semibold" style={{ fontSize: 13, color: "rgba(11,11,11,.65)" }}>{tx(UI.connect.guestSub, lang)}</p>
          <form className="flex gap-[9px]" onSubmit={sign}>
            <input value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={tx(UI.connect.guestPh, lang)} className="h-[48px] flex-1 rounded-[14px] px-[16px] outline-none" style={{ border: "none", background: "var(--color-ink)", color: "var(--color-txt)", fontFamily: "var(--font-body)", fontSize: 14 }} />
            <button type="submit" className="tap grid h-[48px] w-[48px] place-items-center rounded-[14px]" style={{ background: "var(--color-ink)", color: "var(--color-neon-yellow)" }} aria-label="Send">
              <Icon.arrow width={20} height={20} />
            </button>
          </form>
          {entries.length > 0 && (
            <div className="mt-[12px] flex flex-wrap gap-[7px]">
              {entries.map((entry, i) => (
                <span key={i} className="rounded-[12px] px-[12px] py-[8px]" style={{ background: "rgba(11,11,11,.16)", color: "var(--color-ink)", fontSize: 12.5, fontWeight: 600 }}>
                  {entry}
                </span>
              ))}
            </div>
          )}
        </div>
        <button type="button" onClick={copy} className={wc("tap flex flex-col items-center justify-center gap-[12px] font-semibold")} style={{ border: "1px dashed var(--color-line)", background: "transparent", color: copied ? "var(--color-neon-green)" : "var(--color-text-soft)", fontSize: 15 }}>
          <Icon.copy width={24} height={24} /> {copied ? tx(UI.connect.copied, lang) : tx(UI.connect.copy, lang)}
        </button>
      </div>

      {/* footer */}
      <div className="py-[26px] text-center">
        <div className="font-display" style={{ fontSize: 15, color: "var(--color-txt)" }}>
          <span style={{ color: "var(--color-neon-pink)" }}>✦</span> {tx(UI.connect.foot, lang)}
        </div>
        <div style={{ fontSize: 11.5, color: "var(--color-txt-dim)", marginTop: 6 }}>personaWeb · desktop v3.0 · 2026</div>
      </div>
    </div>
  );
}
