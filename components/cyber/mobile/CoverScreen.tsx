"use client";

import { Star, Twinkle, Icon } from "@/components/primitives/icons";
import { Pill, Eyebrow, LiveDot } from "@/components/primitives/atoms";
import { useProfile } from "../profile-context";
import { UI } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";

const TWINKLES: [number, string, number, string, number][] = [
  [18, "16%", 22, "#fff", 0],
  [78, "20%", 30, "var(--color-neon-blue)", 0.6],
  [24, "50%", 14, "#fff", 1.2],
  [82, "46%", 18, "var(--color-neon-yellow)", 0.3],
  [40, "12%", 12, "var(--color-neon-green)", 1.6],
  [64, "54%", 12, "#fff", 0.9],
];

export function CoverScreen({ lang, setLang, onEnter }: { lang: Lang; setLang: (l: Lang) => void; onEnter: () => void }) {
  const { profile } = useProfile();
  return (
    <div className="relative flex min-h-screen flex-col" style={{ background: "#000" }}>
      {/* top label */}
      <div className="absolute left-5 right-5 top-14 z-[3] flex items-center justify-between">
        <Pill style={{ gap: 8, color: "#fff", fontFamily: "var(--font-display)", fontSize: 14, letterSpacing: ".02em" }}>
          <span style={{ color: "var(--color-neon-blue)" }}>✦</span> {UI.brand}
        </Pill>
        <div className="flex items-center gap-[8px]">
          <div className="flex gap-[2px] rounded-full p-[3px]" style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.14)" }}>
            {(["cn", "en"] as Lang[]).map((l) => (
              <button key={l} type="button" onClick={() => setLang(l)} className="tap rounded-full px-[10px] py-[5px] font-bold" style={{ fontSize: 11, background: lang === l ? "#fff" : "transparent", color: lang === l ? "#0a0a0a" : "#cfcfcf" }}>
                {l === "cn" ? "中文" : "EN"}
              </button>
            ))}
          </div>
          <Pill style={{ padding: "6px 10px", border: "1px solid rgba(255,255,255,.18)", color: "#cfcfcf", fontSize: 11 }}>
            <LiveDot color="var(--color-neon-green)" /> {tx(UI.cover.online, lang)}
          </Pill>
        </div>
      </div>

      {/* star field */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2">
          <div style={{ animation: "float 6s ease-in-out infinite" }}>
            <div style={{ animation: "spin-slow 36s linear infinite" }}>
              <Star size={250} color="var(--color-neon-pink)" />
            </div>
          </div>
        </div>
        {TWINKLES.map(([l, t, s, c, d], i) => (
          <div key={i} className="absolute" style={{ left: `${l}%`, top: t, animation: `twk 2.6s ease-in-out ${d}s infinite` }}>
            <Twinkle size={s} color={c} />
          </div>
        ))}
      </div>

      {/* bottom block */}
      <div className="relative z-[3] mt-auto px-[26px] pb-10">
        <Eyebrow style={{ color: "var(--color-neon-blue)", display: "block", marginBottom: 16 }}>
          {tx(UI.cover.eyebrow, lang)}
        </Eyebrow>
        <h1 className="font-display uppercase" style={{ fontSize: 56, color: "#fff", lineHeight: 0.92, letterSpacing: "-.02em" }}>
          {profile.name}<span style={{ color: "var(--color-neon-pink)" }}>.</span>
        </h1>
        <p className="mt-4" style={{ fontSize: 15, lineHeight: 1.5, color: "#b9b9b9", maxWidth: 280 }}>
          {tx(profile.roles, lang)}
        </p>
        <button
          type="button"
          onClick={onEnter}
          className="tap mt-[26px] flex h-[62px] w-full items-center justify-center gap-[10px] rounded-full"
          style={{ background: "#fff", color: "#0a0a0a", fontFamily: "var(--font-display)", fontSize: 17 }}
        >
          {tx(UI.cover.enter, lang)} <Icon.arrowUR width={22} height={22} />
        </button>
        <div className="mt-[18px] flex justify-center gap-[18px]" style={{ color: "var(--color-txt-dim)", fontSize: 12 }}>
          {UI.cover.foot[lang].map((x, i) => (
            <span key={i} className="flex items-center gap-[18px]">
              {i > 0 && <span aria-hidden>·</span>}
              {x}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
