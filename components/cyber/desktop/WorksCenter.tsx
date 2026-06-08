"use client";

import { useState } from "react";
import { Icon } from "@/components/primitives/icons";
import { ImageSlot, Pill, Chip } from "@/components/primitives/atoms";
import { useProfile } from "../profile-context";
import { UI, CATEGORY_LABEL, CATEGORY_FILTER_KEYS } from "@/lib/strings";
import { tx, type Lang } from "@/lib/i18n";
import { neon } from "@/lib/tokens";
import type { Work } from "@/lib/types";

function WorkModal({ w, lang, onClose }: { w: Work; lang: Lang; onClose: () => void }) {
  return (
    <div
      className="absolute inset-0 z-[80] flex items-center justify-center p-[44px]"
      style={{ background: "rgba(4,4,4,.72)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
      onClick={onClose}
    >
      <div
        className="no-scrollbar relative max-h-full w-[560px] max-w-full overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{ background: "var(--color-bg)", border: "1px solid var(--color-line)", borderRadius: 24, animation: "modal-pop .3s cubic-bezier(.22,.9,.3,1) both" }}
      >
        <div className="relative">
          <ImageSlot slotId={`d-${w.id}`} src={w.image} aspect="16/9" radius={0} placeholder={tx(w.title, lang)} className="w-full" style={{ borderRadius: "24px 24px 0 0" }} />
          <button type="button" onClick={onClose} className="tap absolute right-[14px] top-[14px] grid h-[40px] w-[40px] place-items-center rounded-full" style={{ background: "rgba(10,10,10,.55)", backdropFilter: "blur(8px)", color: "var(--color-txt)", fontSize: 22, lineHeight: 1 }} aria-label="Close">×</button>
          <Pill className="absolute left-[16px] top-[16px]" style={{ padding: "6px 13px", background: neon(w.color), color: "var(--color-ink)", fontSize: 12, fontWeight: 700 }}>
            {tx(CATEGORY_LABEL[w.category], lang)}
          </Pill>
        </div>
        <div className="px-[26px] pb-[26px] pt-[22px]">
          <h2 className="font-display" style={{ fontSize: 30, color: "var(--color-txt)" }}>{tx(w.title, lang)}</h2>
          <div className="mt-[6px] font-semibold" style={{ fontSize: 13, color: neon(w.color) }}>{tx(w.tag, lang)}</div>
          <p className="mt-[16px]" style={{ fontSize: 15, lineHeight: 1.65, color: "var(--color-text-soft)" }}>{tx(w.desc, lang)}</p>
          <div className="mt-[20px] flex gap-[24px]">
            <div>
              <div className="font-display" style={{ fontSize: 20, color: "var(--color-txt)" }}>{w.likes}</div>
              <div style={{ fontSize: 11.5, color: "var(--color-txt-dim)", fontWeight: 600 }}>{tx(UI.works.likes, lang)}</div>
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 20, color: "var(--color-txt)" }}>{w.views}</div>
              <div style={{ fontSize: 11.5, color: "var(--color-txt-dim)", fontWeight: 600 }}>{tx(UI.works.views, lang)}</div>
            </div>
          </div>
          <button type="button" className="tap mt-[22px] flex w-full items-center justify-center gap-[9px] rounded-full p-[16px]" style={{ background: "var(--color-sel-bg)", color: "var(--color-sel-ink)", fontFamily: "var(--font-display)", fontSize: 15 }}>
            {tx(UI.works.view, lang)} <Icon.arrowUR width={20} height={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function WorksCenter({ lang }: { lang: Lang }) {
  const data = useProfile();
  const [cat, setCat] = useState<(typeof CATEGORY_FILTER_KEYS)[number]>("All");
  const [open, setOpen] = useState<Work | null>(null);
  const list = cat === "All" ? data.works : data.works.filter((w) => w.category === cat);

  return (
    <div className="flex h-full flex-col">
      <div className="mb-[18px] flex flex-wrap gap-[9px]">
        {CATEGORY_FILTER_KEYS.map((c, i) => (
          <Chip key={c} active={c === cat} onClick={() => setCat(c)} height={38}>
            {UI.works.filters[lang][i]}
          </Chip>
        ))}
        <span className="ml-auto self-center font-semibold" style={{ fontSize: 13, color: "var(--color-txt-dim)" }}>
          {data.works.length} {tx(UI.works.count, lang)}
        </span>
      </div>

      <div className="no-scrollbar grid flex-1 content-start gap-[14px] overflow-y-auto pb-[6px]" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
        {list.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setOpen(w)}
            className="tap flex flex-col overflow-hidden rounded-[var(--radius-wc)] text-left"
            style={{ background: "var(--color-card)", border: "1px solid var(--color-line)", gridColumn: w.span === 2 ? "span 2" : "span 1" }}
          >
            <div className="relative">
              <ImageSlot slotId={`d-${w.id}`} src={w.image} aspect={w.aspect} radius={0} placeholder={tx(w.title, lang)} className="w-full" />
              <Pill className="absolute left-[10px] top-[10px]" style={{ padding: "5px 11px", background: neon(w.color), color: "var(--color-ink)", fontSize: 11, fontWeight: 700 }}>
                {tx(CATEGORY_LABEL[w.category], lang)}
              </Pill>
            </div>
            <div className="px-[14px] pb-[14px] pt-[12px]">
              <div className="font-display" style={{ fontSize: 16, color: "var(--color-txt)", lineHeight: 1.05 }}>{tx(w.title, lang)}</div>
              <div className="mt-[4px] font-semibold" style={{ fontSize: 12, color: "var(--color-txt-dim)" }}>{tx(w.tag, lang)}</div>
              <div className="mt-[9px] flex gap-[13px]" style={{ fontSize: 11.5, fontWeight: 700, color: "var(--color-txt-dim)" }}>
                <span className="flex items-center gap-[4px]"><Icon.heart width={13} height={13} /> {w.likes}</span>
                <span className="flex items-center gap-[4px]"><Icon.eye width={13} height={13} /> {w.views}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {open && <WorkModal w={open} lang={lang} onClose={() => setOpen(null)} />}
    </div>
  );
}
