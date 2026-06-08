"use client";

import { Icon, type IconName } from "@/components/primitives/icons";
import { Eyebrow, Pill, ProgressBar } from "@/components/primitives/atoms";
import { useProfile } from "../profile-context";
import { UI } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";
import { neon } from "@/lib/tokens";

function wc(extra = "") {
  return `relative overflow-hidden rounded-[var(--radius-wc)] ${extra}`;
}

const STAT_COLORS = ["var(--color-neon-pink)", "var(--color-neon-blue)", "var(--color-neon-green)"];

export function PersonaCenter({ lang }: { lang: Lang }) {
  const { profile, currently, tools, skills } = useProfile();
  const stats: [string, string][] = [
    [profile.stats.followers, tx(UI.persona.stats.followers, lang)],
    [profile.stats.works, tx(UI.persona.stats.works, lang)],
    [profile.stats.since, tx(UI.persona.stats.since, lang)],
  ];
  const nows: { label: string; value: string; icon: IconName; color: string }[] = [
    { label: tx(UI.persona.playing, lang), value: tx(currently.playing, lang), icon: "game", color: "var(--color-neon-green)" },
    { label: tx(UI.persona.listening, lang), value: tx(currently.listening, lang), icon: "play", color: "var(--color-neon-pink)" },
    { label: tx(UI.persona.based, lang), value: tx(currently.basedIn, lang), icon: "pin", color: "var(--color-neon-blue)" },
  ];

  return (
    <div className="pb-[8px]">
      {/* bio + stats */}
      <div className={wc("p-[22px]")} style={{ background: "var(--color-card)" }}>
        <p className="mb-[18px]" style={{ fontSize: 16, lineHeight: 1.65, color: "var(--color-text-soft)" }}>{tx(profile.bio, lang)}</p>
        <div className="flex">
          {stats.map(([n, l], i) => (
            <div key={l} className="flex items-stretch">
              {i > 0 && <div style={{ width: 1, background: "var(--color-line)", margin: "0 18px" }} />}
              <div>
                <div className="font-display" style={{ fontSize: 26, color: STAT_COLORS[i] }}>{n}</div>
                <div className="mt-[3px] font-semibold" style={{ fontSize: 12, color: "var(--color-txt-dim)" }}>{l}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[16px] grid gap-[16px]" style={{ gridTemplateColumns: "1fr 1fr" }}>
        {/* left: vibe + toolbox */}
        <div className={wc("p-[20px]")} style={{ background: "var(--color-card)" }}>
          <Eyebrow style={{ display: "block", marginBottom: 13 }}>{tx(UI.persona.vibeTitle, lang)}</Eyebrow>
          <div className="flex flex-wrap gap-[8px]">
            {profile.tags.map((tg) => (
              <Pill key={tx(tg.label, lang)} style={{ padding: "8px 14px", border: `1.5px solid ${neon(tg.color)}`, color: neon(tg.color), fontSize: 13 }}>
                {tx(tg.label, lang)}
              </Pill>
            ))}
          </div>
          <Eyebrow style={{ display: "block", margin: "22px 0 13px" }}>{tx(UI.persona.toolsTitle, lang)}</Eyebrow>
          <div className={wc("p-[14px]")} style={{ background: "var(--color-neon-yellow)" }}>
            <div className="flex flex-wrap gap-[7px]">
              {tools.map((x) => (
                <span key={x} className="rounded-full font-semibold" style={{ padding: "6px 11px", background: "var(--color-ink)", color: "var(--color-neon-yellow)", fontSize: 12 }}>{x}</span>
              ))}
            </div>
          </div>
        </div>

        {/* right: currently + skills */}
        <div className={wc("p-[20px]")} style={{ background: "var(--color-card)" }}>
          <Eyebrow style={{ display: "block", marginBottom: 13 }}>{tx(UI.persona.nowTitle, lang)}</Eyebrow>
          <div className="mb-[20px] flex gap-[11px]">
            {nows.map((n) => {
              const I = Icon[n.icon];
              return (
                <div key={n.label} className="min-w-0 flex-1">
                  <div className="mb-[8px] grid h-[32px] w-[32px] place-items-center rounded-[10px]" style={{ background: n.color, color: "var(--color-ink)" }}>
                    <I width={18} height={18} />
                  </div>
                  <Eyebrow style={{ fontSize: 9.5 }}>{n.label}</Eyebrow>
                  <div className="mt-[3px] overflow-hidden font-semibold text-ellipsis whitespace-nowrap" style={{ fontSize: 13.5, color: "var(--color-txt)" }}>{n.value}</div>
                </div>
              );
            })}
          </div>
          <Eyebrow style={{ display: "block", marginBottom: 13 }}>{tx(UI.persona.skillsTitle, lang)}</Eyebrow>
          <div className="flex flex-col gap-[13px]">
            {skills.map((s) => (
              <div key={tx(s.label, lang)}>
                <div className="mb-[6px] flex justify-between gap-[10px]">
                  <span className="whitespace-nowrap" style={{ fontSize: 13.5, fontWeight: 600, color: "var(--color-text-soft)" }}>{tx(s.label, lang)}</span>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: neon(s.color) }}>{s.value}%</span>
                </div>
                <ProgressBar value={s.value} fill={neon(s.color)} height={7} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
