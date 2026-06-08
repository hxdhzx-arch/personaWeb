"use client";

import { useState, type ReactNode } from "react";
import type { Localized, Lang } from "@/lib/i18n";

const inputBase =
  "w-full rounded-[10px] px-[12px] py-[9px] outline-none";
const inputStyle = {
  background: "var(--color-card-2)",
  border: "1px solid var(--color-line)",
  color: "var(--color-txt)",
  fontFamily: "var(--font-body)",
  fontSize: 14,
} as const;
const labelStyle = {
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: ".1em",
  textTransform: "uppercase" as const,
  color: "var(--color-txt-dim)",
};

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-[var(--radius-wc)] p-[18px]" style={{ background: "var(--color-card)", border: "1px solid var(--color-line)" }}>
      <h2 className="mb-[14px] font-display" style={{ fontSize: 17, color: "var(--color-txt)" }}>{title}</h2>
      <div className="flex flex-col gap-[12px]">{children}</div>
    </section>
  );
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  return (
    <label className="flex flex-col gap-[5px]">
      <span style={labelStyle}>{label}</span>
      {multiline ? (
        <textarea className={inputBase} style={{ ...inputStyle, minHeight: 70, resize: "vertical" }} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className={inputBase} style={inputStyle} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

/** Localized {en,cn} field — edits the slot for the active editing language. */
export function LField({
  label,
  value,
  lang,
  onChange,
  placeholder,
  multiline,
}: {
  label: string;
  value: Localized;
  lang: Lang;
  onChange: (next: Localized) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  return (
    <TextField
      label={`${label} · ${lang.toUpperCase()}`}
      value={value[lang]}
      placeholder={placeholder}
      multiline={multiline}
      onChange={(v) => onChange({ ...value, [lang]: v })}
    />
  );
}

export function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <label className="flex flex-col gap-[5px]">
      <span style={labelStyle}>{label}</span>
      <input
        type="number"
        className={inputBase}
        style={inputStyle}
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value) || 0)))}
      />
    </label>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
}) {
  return (
    <label className="flex flex-col gap-[5px]">
      <span style={labelStyle}>{label}</span>
      <select className={inputBase} style={inputStyle} value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: string;
  onChange: (url: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function upload(file: File) {
    setBusy(true);
    setErr(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Upload failed");
      onChange(json.url);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-[5px]">
      <span style={labelStyle}>{label}</span>
      <div className="flex items-center gap-[12px]">
        <span className="grid h-[52px] w-[52px] shrink-0 place-items-center overflow-hidden rounded-[12px]" style={{ background: "var(--color-card-2)", border: "1px solid var(--color-line)" }}>
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element -- editor thumbnail, not the public site
            <img src={value} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <span style={{ fontSize: 18, color: "var(--color-txt-dim)" }}>＋</span>
          )}
        </span>
        <label className="tap cursor-pointer rounded-full px-[14px] py-[8px] font-semibold" style={{ border: "1px solid var(--color-line)", background: "var(--color-card-2)", color: "var(--color-txt)", fontSize: 13 }}>
          {busy ? "Uploading…" : "Upload"}
          <input type="file" accept="image/png,image/jpeg,image/webp,image/avif" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); e.target.value = ""; }} />
        </label>
        {err && <span style={{ fontSize: 12, color: "var(--color-neon-pink)" }}>{err}</span>}
      </div>
    </div>
  );
}

export function ListEditor<T>({
  label,
  items,
  onChange,
  create,
  render,
  addLabel = "Add",
}: {
  label: string;
  items: T[];
  onChange: (items: T[]) => void;
  create: () => T;
  render: (item: T, update: (next: T) => void, index: number) => ReactNode;
  addLabel?: string;
}) {
  const setAt = (i: number, next: T) => onChange(items.map((it, j) => (j === i ? next : it)));
  const removeAt = (i: number) => onChange(items.filter((_, j) => j !== i));
  return (
    <div className="flex flex-col gap-[10px]">
      <span style={labelStyle}>{label}</span>
      {items.map((item, i) => (
        <div key={i} className="rounded-[12px] p-[12px]" style={{ background: "var(--color-card-2)", border: "1px solid var(--color-line)" }}>
          <div className="mb-[8px] flex items-center justify-between">
            <span style={{ fontSize: 11, color: "var(--color-txt-dim)", fontWeight: 700 }}>#{i + 1}</span>
            <button type="button" onClick={() => removeAt(i)} className="tap rounded-full px-[10px] py-[4px]" style={{ border: "1px solid var(--color-line)", color: "var(--color-neon-pink)", fontSize: 12, fontWeight: 600 }}>
              Remove
            </button>
          </div>
          <div className="flex flex-col gap-[10px]">{render(item, (next) => setAt(i, next), i)}</div>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...items, create()])} className="tap self-start rounded-full px-[14px] py-[8px] font-semibold" style={{ border: "1px dashed var(--color-line)", color: "var(--color-txt)", fontSize: 13 }}>
        ＋ {addLabel}
      </button>
    </div>
  );
}
