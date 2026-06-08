"use client";

import { Icon } from "@/components/primitives/icons";
import { Avatar, Eyebrow, Pill, LiveDot, StatBox, NowCard, ProgressBar } from "@/components/primitives/atoms";
import { useProfile } from "../profile-context";
import { UI } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";
import { neon } from "@/lib/tokens";
import type { MobilePage } from "./MobileApp";

export function ProfileScreen({ lang, setPage }: { lang: Lang; setPage: (p: MobilePage) => void }) {
  const { profile, currently, tools, skills } = useProfile();

  return (
    <div className="px-[18px] pt-[22px] pb-[120px]">
      {/* hero */}
      <div className="mb-[16px] flex items-center gap-[14px]">
        <Avatar slotId={profile.avatarSlotId} src={profile.avatarImage} size={78} ring="var(--color-neon-pink)" priority />
        <div className="min-w-0 flex-1">
          <h1 className="font-display" style={{ fontSize: 27, color: "var(--color-txt)", lineHeight: 1 }}>{profile.name}</h1>
          <div className="mt-[4px] font-semibold" style={{ fontSize: 13.5, color: "var(--color-neon-blue)" }}>{profile.handle}</div>
          <Pill className="mt-[8px]" style={{ padding: "5px 11px", background: "rgba(61,245,122,.12)", color: "var(--color-neon-green)", fontSize: 12 }}>
            <LiveDot color="var(--color-neon-green)" /> {tx(profile.status, lang)}
          </Pill>
        </div>
      </div>

      {/* bio */}
      <p className="mb-[14px]" style={{ fontSize: 14.5, lineHeight: 1.55, color: "var(--color-text-soft)" }}>{tx(profile.bio, lang)}</p>

      {/* stats */}
      <div className="mb-[16px] flex rounded-[var(--radius-card-lg)] py-[16px] px-[8px]" style={{ background: "var(--color-card)", border: "1px solid var(--color-line)" }}>
        <StatBox n={profile.stats.followers} label={tx(UI.persona.stats.followers, lang)} color="var(--color-neon-pink)" />
        <div style={{ width: 1, background: "var(--color-line)" }} />
        <StatBox n={profile.stats.works} label={tx(UI.persona.stats.works, lang)} color="var(--color-neon-blue)" />
        <div style={{ width: 1, background: "var(--color-line)" }} />
        <StatBox n={profile.stats.since} label={tx(UI.persona.stats.since, lang)} color="var(--color-neon-green)" />
      </div>

      {/* tags */}
      <Eyebrow style={{ display: "block", marginBottom: 10 }}>{tx(UI.persona.vibeTitle, lang)}</Eyebrow>
      <div className="mb-[20px] flex flex-wrap gap-[8px]">
        {profile.tags.map((tg) => (
          <Pill key={tx(tg.label, lang)} style={{ padding: "8px 14px", border: `1.5px solid ${neon(tg.color)}`, color: neon(tg.color), fontSize: 13 }}>
            {tx(tg.label, lang)}
          </Pill>
        ))}
      </div>

      {/* currently */}
      <Eyebrow style={{ display: "block", marginBottom: 10 }}>{tx(UI.persona.nowTitle, lang)}</Eyebrow>
      <div className="mb-[11px] flex gap-[11px]">
        <NowCard label={tx(UI.persona.playing, lang)} value={tx(currently.playing, lang)} color="var(--color-neon-green)" icon="game" />
        <NowCard label={tx(UI.persona.listening, lang)} value={tx(currently.listening, lang)} color="var(--color-neon-pink)" icon="play" />
        <NowCard label={tx(UI.persona.based, lang)} value={tx(currently.basedIn, lang)} color="var(--color-neon-blue)" icon="pin" />
      </div>

      {/* toolbox */}
      <div className="mb-[20px] rounded-[var(--radius-card-lg)] p-[16px]" style={{ background: "var(--color-neon-yellow)", color: "var(--color-ink)" }}>
        <Eyebrow style={{ display: "block", color: "rgba(11,11,11,.6)", marginBottom: 11 }}>{tx(UI.persona.toolsTitle, lang)} ✦</Eyebrow>
        <div className="flex flex-wrap gap-[7px]">
          {tools.map((t) => (
            <span key={t} className="rounded-full font-semibold" style={{ padding: "7px 13px", background: "var(--color-ink)", color: "var(--color-neon-yellow)", fontSize: 12.5 }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* skills */}
      <Eyebrow style={{ display: "block", marginBottom: 12 }}>{tx(UI.persona.skillsTitle, lang)}</Eyebrow>
      <div className="mb-[22px] flex flex-col gap-[14px]">
        {skills.map((s) => (
          <div key={tx(s.label, lang)}>
            <div className="mb-[6px] flex justify-between">
              <span style={{ fontSize: 13.5, fontWeight: 600, color: "var(--color-text-soft)" }}>{tx(s.label, lang)}</span>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: neon(s.color) }}>{s.value}%</span>
            </div>
            <ProgressBar value={s.value} fill={neon(s.color)} height={7} />
          </div>
        ))}
      </div>

      {/* commission CTA */}
      <button
        type="button"
        onClick={() => setPage("connect")}
        className="tap flex w-full items-center justify-between rounded-[var(--radius-card-lg)] px-[20px] py-[18px] text-left"
        style={{ background: "var(--color-neon-pink)", color: "var(--color-ink)" }}
      >
        <div>
          <div className="font-display" style={{ fontSize: 18, color: "var(--color-ink)" }}>{tx(UI.persona.commission, lang)}</div>
          <div className="mt-[3px] font-semibold" style={{ fontSize: 12.5, color: "rgba(11,11,11,.62)" }}>{tx(UI.persona.commissionSub, lang)}</div>
        </div>
        <span className="grid h-[46px] w-[46px] place-items-center rounded-full" style={{ background: "var(--color-ink)", color: "var(--color-neon-pink)" }}>
          <Icon.arrowUR width={22} height={22} />
        </span>
      </button>
    </div>
  );
}
