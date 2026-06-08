"use client";

import { useState, type FormEvent } from "react";
import { Star, Icon, type IconName } from "@/components/primitives/icons";
import { Pill, Eyebrow, LiveDot } from "@/components/primitives/atoms";
import { useProfile } from "../profile-context";
import { UI } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";
import { neon } from "@/lib/tokens";
import type { SocialLink } from "@/lib/types";
import type { MobilePage } from "./MobileApp";

const LINK_ICON: Record<SocialLink["kind"], IconName> = { insta: "insta", github: "github", mail: "mail" };

function LinkBlock({ link, lang, big }: { link: SocialLink; lang: Lang; big?: boolean }) {
  const dark = link.color !== "card";
  const ink = dark ? "var(--color-ink)" : "var(--color-txt)";
  const bg = link.color === "card" ? "var(--color-card)" : neon(link.color);
  const I = Icon[LINK_ICON[link.kind]];
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      className="tap flex items-center gap-[14px] overflow-hidden rounded-[var(--radius-card-lg)] no-underline"
      style={{ padding: big ? 20 : "17px 18px", background: bg, border: dark ? "none" : "1px solid var(--color-line)" }}
    >
      <span
        className="grid shrink-0 place-items-center rounded-[16px]"
        style={{ width: big ? 52 : 46, height: big ? 52 : 46, background: dark ? "rgba(11,11,11,.14)" : "var(--color-card-2)", color: ink }}
      >
        <I width={big ? 26 : 24} height={big ? 26 : 24} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="font-display" style={{ fontSize: big ? 19 : 16, color: ink, lineHeight: 1 }}>{tx(link.label, lang)}</div>
        <div className="mt-[4px] overflow-hidden font-semibold text-ellipsis whitespace-nowrap" style={{ fontSize: 12.5, color: dark ? "rgba(11,11,11,.6)" : "var(--color-txt-dim)" }}>
          {tx(link.handle, lang)}
        </div>
      </div>
      <span style={{ color: ink, opacity: 0.85 }}><Icon.arrowUR width={22} height={22} /></span>
    </a>
  );
}

export function ConnectScreen({ lang, setPage }: { lang: Lang; setPage: (p: MobilePage) => void }) {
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
    <div className="px-[18px] pt-[22px] pb-[120px]">
      <h1 className="font-display" style={{ fontSize: 34, color: "var(--color-txt)", marginBottom: 4, lineHeight: 0.92 }}>
        {tx(UI.top.connect.t, lang)} <span style={{ color: "var(--color-neon-blue)" }}>✦</span>
      </h1>
      <p className="mb-[20px]" style={{ fontSize: 14, color: "var(--color-txt-dim)" }}>{tx(UI.connect.hi, lang)}</p>

      {/* commission banner */}
      <div className="mb-[18px] flex items-center justify-between rounded-[var(--radius-card-lg)] p-[18px]" style={{ background: "var(--color-neon-green)", color: "var(--color-ink)" }}>
        <div>
          <Pill style={{ padding: 0, color: "var(--color-ink)", fontSize: 12, marginBottom: 6 }}>
            <LiveDot color="var(--color-ink)" /> {tx(UI.connect.banner, lang)}
          </Pill>
          <div className="font-display" style={{ fontSize: 18, color: "var(--color-ink)", lineHeight: 1.05 }}>
            {tx(commission.slotsPhrase, lang)}
          </div>
        </div>
        <div style={{ animation: "float 5s ease-in-out infinite" }}>
          <Star size={56} color="var(--color-ink)" glow={false} />
        </div>
      </div>

      {/* link blocks */}
      <div className="mb-[18px] flex flex-col gap-[11px]">
        <LinkBlock link={links[0]} lang={lang} big />
        <LinkBlock link={links[1]} lang={lang} />
        <LinkBlock link={links[2]} lang={lang} />
      </div>

      {/* copy email */}
      <button
        type="button"
        onClick={copy}
        className="tap mb-[24px] flex h-[54px] w-full items-center justify-center gap-[10px] rounded-full"
        style={{ border: "1px dashed var(--color-line)", background: "transparent", color: copied ? "var(--color-neon-green)" : "var(--color-text-soft)", fontSize: 14, fontWeight: 600 }}
      >
        <Icon.copy width={18} height={18} /> {copied ? tx(UI.connect.copied, lang) : tx(UI.connect.copy, lang)}
      </button>

      {/* guestbook */}
      <Eyebrow style={{ display: "block", marginBottom: 11 }}>{tx(UI.connect.beforeYouGo, lang)}</Eyebrow>
      <div className="mb-[14px] rounded-[var(--radius-card-lg)] p-[18px]" style={{ background: "var(--color-neon-yellow)", color: "var(--color-ink)" }}>
        <div className="font-display" style={{ fontSize: 17, color: "var(--color-ink)", marginBottom: 6 }}>{tx(UI.connect.guestTitle, lang)}</div>
        <p className="mb-[13px] font-semibold" style={{ fontSize: 13, color: "rgba(11,11,11,.65)" }}>{tx(UI.connect.guestSub, lang)}</p>
        <form className="flex gap-[8px]" onSubmit={sign}>
          <input
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder={tx(UI.connect.guestPh, lang)}
            className="h-[46px] flex-1 rounded-[14px] px-[15px] outline-none"
            style={{ border: "none", background: "var(--color-ink)", color: "var(--color-txt)", fontFamily: "var(--font-body)", fontSize: 13.5 }}
          />
          <button type="submit" className="tap grid h-[46px] w-[46px] place-items-center rounded-[14px]" style={{ background: "var(--color-ink)", color: "var(--color-neon-yellow)" }} aria-label="Send">
            <Icon.arrow width={20} height={20} />
          </button>
        </form>
        {entries.length > 0 && (
          <div className="mt-[12px] flex flex-col gap-[7px]">
            {entries.map((entry, i) => (
              <div key={i} className="rounded-[12px] px-[13px] py-[9px]" style={{ background: "rgba(11,11,11,.16)", color: "var(--color-ink)", fontSize: 13, fontWeight: 600 }}>
                {entry}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* footer */}
      <div className="py-[22px] text-center">
        <button type="button" onClick={() => setPage("cover")} className="tap inline-flex items-center gap-[8px] font-display" style={{ fontSize: 14, color: "var(--color-txt)" }}>
          <span style={{ color: "var(--color-neon-pink)" }}>✦</span> {tx(UI.connect.foot, lang)}
        </button>
        <div style={{ fontSize: 11, color: "var(--color-txt-dim)", marginTop: 6 }}>personaWeb · v3.0 · 2026</div>
      </div>
    </div>
  );
}
