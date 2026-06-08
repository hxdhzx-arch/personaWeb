"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/primitives/icons";
import { ImageSlot, Pill, Chip } from "@/components/primitives/atoms";
import { useProfile } from "../profile-context";
import { UI, CATEGORY_LABEL, CATEGORY_FILTER_KEYS } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";
import { neon } from "@/lib/tokens";
import type { Work } from "@/lib/types";

function WorkCard({ w, lang, onOpen }: { w: Work; lang: Lang; onOpen: (w: Work) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(w)}
      className="tap flex flex-col overflow-hidden rounded-[var(--radius-card-lg)] text-left"
      style={{ gridColumn: w.span === 2 ? "span 2" : "span 1", border: "1px solid var(--color-line)", background: "var(--color-card)" }}
    >
      <div className="relative">
        <ImageSlot slotId={`sl-${w.id}`} src={w.image} aspect={w.aspect} radius={0} placeholder={tx(w.title, lang)} className="w-full" />
        <Pill className="absolute left-[9px] top-[9px]" style={{ padding: "5px 11px", background: neon(w.color), color: "var(--color-ink)", fontSize: 11, fontWeight: 700 }}>
          {tx(CATEGORY_LABEL[w.category], lang)}
        </Pill>
      </div>
      <div className="px-[13px] pb-[13px] pt-[11px]">
        <div className="font-display" style={{ fontSize: 15, color: "var(--color-txt)", lineHeight: 1 }}>{tx(w.title, lang)}</div>
        <div className="mt-[4px] font-semibold" style={{ fontSize: 11.5, color: "var(--color-txt-dim)" }}>{tx(w.tag, lang)}</div>
        <div className="mt-[9px] flex gap-[12px]" style={{ fontSize: 11, fontWeight: 700, color: "var(--color-txt-dim)" }}>
          <span className="flex items-center gap-[4px]"><Icon.heart width={13} height={13} /> {w.likes}</span>
          <span className="flex items-center gap-[4px]"><Icon.eye width={13} height={13} /> {w.views}</span>
        </div>
      </div>
    </button>
  );
}

function WorkSheet({ w, lang, onClose }: { w: Work; lang: Lang; onClose: () => void }) {
  const [up, setUp] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => setUp(true));
    return () => cancelAnimationFrame(r);
  }, []);
  return (
    <div
      className="fixed inset-0 z-[70] flex items-end"
      style={{ background: "rgba(4,4,4,.7)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}
      onClick={onClose}
    >
      <div
        className="no-scrollbar w-full overflow-y-auto pb-[30px]"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--color-bg)",
          borderRadius: "30px 30px 48px 48px",
          borderTop: "1px solid var(--color-line)",
          maxHeight: "88vh",
          transform: up ? "translateY(0)" : "translateY(100%)",
          transition: "transform .4s cubic-bezier(.22,.9,.3,1)",
        }}
      >
        <div className="relative">
          <ImageSlot slotId={`sl-${w.id}`} src={w.image} aspect="16/11" radius={0} placeholder={tx(w.title, lang)} className="w-full" style={{ borderRadius: "30px 30px 0 0" }} />
          <button
            type="button"
            onClick={onClose}
            className="tap absolute right-[14px] top-[14px] grid h-[38px] w-[38px] place-items-center rounded-full"
            style={{ background: "rgba(10,10,10,.55)", backdropFilter: "blur(8px)", color: "var(--color-txt)", fontSize: 20, lineHeight: 1 }}
            aria-label="Close"
          >
            ×
          </button>
          <Pill className="absolute left-[16px] top-[16px]" style={{ padding: "6px 13px", background: neon(w.color), color: "var(--color-ink)", fontSize: 12, fontWeight: 700 }}>
            {tx(CATEGORY_LABEL[w.category], lang)}
          </Pill>
        </div>
        <div className="px-[22px] pt-[20px]">
          <h2 className="font-display" style={{ fontSize: 30, color: "var(--color-txt)" }}>{tx(w.title, lang)}</h2>
          <div className="mt-[6px] font-semibold" style={{ fontSize: 13, color: neon(w.color) }}>{tx(w.tag, lang)}</div>
          <p className="mt-[14px]" style={{ fontSize: 14.5, lineHeight: 1.6, color: "var(--color-text-soft)" }}>{tx(w.desc, lang)}</p>
          <div className="mt-[18px] flex gap-[20px]">
            <div>
              <div className="font-display" style={{ fontSize: 20, color: "var(--color-txt)" }}>{w.likes}</div>
              <div style={{ fontSize: 11, color: "var(--color-txt-dim)", fontWeight: 600 }}>{tx(UI.works.likes, lang)}</div>
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 20, color: "var(--color-txt)" }}>{w.views}</div>
              <div style={{ fontSize: 11, color: "var(--color-txt-dim)", fontWeight: 600 }}>{tx(UI.works.views, lang)}</div>
            </div>
          </div>
          <button
            type="button"
            className="tap mt-[20px] flex w-full items-center justify-center gap-[9px] rounded-full p-[16px]"
            style={{ background: "var(--color-sel-bg)", color: "var(--color-sel-ink)", fontFamily: "var(--font-display)", fontSize: 15 }}
          >
            {tx(UI.works.view, lang)} <Icon.arrowUR width={20} height={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function WorksScreen({ lang }: { lang: Lang }) {
  const { works } = useProfile();
  const [cat, setCat] = useState<(typeof CATEGORY_FILTER_KEYS)[number]>("All");
  const [open, setOpen] = useState<Work | null>(null);
  const list = cat === "All" ? works : works.filter((w) => w.category === cat);

  return (
    <div className="px-[18px] pt-[22px] pb-[120px]">
      <div className="mb-[16px] flex items-end justify-between">
        <h1 className="font-display" style={{ fontSize: 34, color: "var(--color-txt)" }}>
          {tx(UI.top.works.t, lang)}<span style={{ color: "var(--color-neon-green)" }}>.</span>
        </h1>
        <span className="pb-[6px] font-semibold" style={{ fontSize: 12.5, color: "var(--color-txt-dim)" }}>
          {works.length} {tx(UI.works.count, lang)}
        </span>
      </div>

      {/* filters */}
      <div className="no-scrollbar mb-[16px] flex gap-[8px] overflow-x-auto pb-[2px]">
        {CATEGORY_FILTER_KEYS.map((c, i) => (
          <Chip key={c} active={c === cat} onClick={() => setCat(c)}>
            {UI.works.filters[lang][i]}
          </Chip>
        ))}
      </div>

      {/* bento grid */}
      <div className="grid items-start gap-[11px]" style={{ gridTemplateColumns: "1fr 1fr" }}>
        {list.map((w) => (
          <WorkCard key={w.id} w={w} lang={lang} onOpen={setOpen} />
        ))}
      </div>

      {open && <WorkSheet w={open} lang={lang} onClose={() => setOpen(null)} />}
    </div>
  );
}
