"use client";

import { Star, Twinkle, Icon } from "@/components/primitives/icons";
import { Pill, LiveDot, Eyebrow } from "@/components/primitives/atoms";
import { useProfile } from "../profile-context";
import { UI } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";

const TWINKLES: [number, string, number, string, number][] = [
  [14, "22%", 22, "#fff", 0],
  [82, "26%", 30, "var(--color-neon-blue)", 0.6],
  [20, "60%", 16, "var(--color-neon-yellow)", 1.2],
  [86, "62%", 18, "#fff", 0.3],
  [8, "44%", 13, "var(--color-neon-green)", 1.6],
];

export function DCover({
  lang,
  setLang,
  onEnter,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
  onEnter: () => void;
}) {
  const { profile } = useProfile();
  return (
    <div className="relative h-screen w-full overflow-hidden" style={{ background: "#000" }}>
      {/* top */}
      <div className="absolute left-[36px] right-[36px] top-[26px] z-[3] flex items-center justify-between">
        <div className="flex items-center gap-[8px] font-display" style={{ fontSize: 15, color: "#fff" }}>
          <span style={{ color: "var(--color-neon-blue)" }}>✦</span> {UI.brand}
        </div>
        <div className="flex items-center gap-[12px]">
          <div className="flex gap-[2px] rounded-full p-[4px]" style={{ background: "var(--color-card)", border: "1px solid var(--color-line)" }}>
            {(["cn", "en"] as Lang[]).map((l) => (
              <button key={l} type="button" onClick={() => setLang(l)} className="tap rounded-full px-[17px] py-[9px] font-bold" style={{ fontSize: 13, background: lang === l ? "#fff" : "transparent", color: lang === l ? "#0a0a0a" : "var(--color-txt-dim)" }}>
                {l === "cn" ? "中文" : "EN"}
              </button>
            ))}
          </div>
          <Pill style={{ padding: "7px 13px", border: "1px solid rgba(255,255,255,.18)", color: "#cfcfcf", fontSize: 12 }}>
            <LiveDot color="var(--color-neon-green)" /> {tx(UI.cover.online, lang)}
          </Pill>
        </div>
      </div>

      {/* star */}
      <div className="absolute z-[1]" style={{ top: "40%", left: "57%", transform: "translate(-50%,-50%)" }}>
        <div style={{ animation: "float 6s ease-in-out infinite" }}>
          <div style={{ animation: "spin-slow 36s linear infinite" }}>
            <Star size={300} color="var(--color-neon-pink)" />
          </div>
        </div>
      </div>
      {TWINKLES.map(([l, t, s, c, d], i) => (
        <div key={i} className="absolute z-[1]" style={{ left: `${l}%`, top: t, animation: `twk 2.6s ease-in-out ${d}s infinite` }}>
          <Twinkle size={s} color={c} />
        </div>
      ))}

      {/* bottom */}
      <div className="absolute z-[3]" style={{ left: 64, bottom: 64 }}>
        <Eyebrow style={{ display: "block", color: "var(--color-neon-blue)", marginBottom: 14 }}>{tx(UI.cover.eyebrow, lang)}</Eyebrow>
        <h1 className="font-display uppercase" style={{ fontSize: 72, color: "#fff", lineHeight: 0.9 }}>
          {profile.name}<span style={{ color: "var(--color-neon-pink)" }}>.</span>
        </h1>
        <p className="mt-[18px]" style={{ fontSize: 16, lineHeight: 1.55, color: "#bcbcbc", maxWidth: 460 }}>{tx(profile.roles, lang)}</p>
        <div className="mt-[26px] flex items-center gap-[14px]">
          <button type="button" onClick={onEnter} className="tap flex h-[60px] items-center gap-[10px] rounded-full px-[30px] font-display" style={{ background: "#fff", color: "#0a0a0a", fontSize: 16 }}>
            {tx(UI.cover.enter, lang)} <Icon.arrowUR width={22} height={22} />
          </button>
          <div className="flex items-center gap-[14px]" style={{ color: "var(--color-txt-dim)", fontSize: 12 }}>
            {UI.cover.foot[lang].map((x, i) => (
              <span key={i} className="flex items-center gap-[14px]">
                {i > 0 && <span aria-hidden>·</span>}
                {x}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
