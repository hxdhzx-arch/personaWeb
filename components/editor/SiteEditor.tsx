"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import type { MockData, Work, SocialLink, PersonaTag, Skill, WorkCategory } from "@/lib/types";
import type { NeonColor } from "@/lib/tokens";
import { saveSite } from "@/lib/editor-actions";
import { Section, TextField, LField, NumberField, SelectField, ImageField, ListEditor } from "./fields";

const NEON_COLORS = ["blue", "yellow", "pink", "green", "white"] as const satisfies readonly NeonColor[];
const LINK_COLORS = ["pink", "blue", "green", "yellow", "white", "card"] as const;
const CATEGORIES = ["Art", "Design", "Code"] as const satisfies readonly WorkCategory[];
const KINDS = ["insta", "github", "mail"] as const;

const csv = (arr: string[]) => arr.join(", ");
const fromCsv = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

type Initial = { data: MockData; theme: string; defaultLang: string; published: boolean };

export function SiteEditor({ initial, username }: { initial: Initial; username: string }) {
  const [draft, setDraft] = useState<MockData>(initial.data);
  const [theme, setTheme] = useState<"cyber" | "warm">(initial.theme === "warm" ? "warm" : "cyber");
  const [defaultLang, setDefaultLang] = useState<Lang>(initial.defaultLang === "cn" ? "cn" : "en");
  const [published, setPublished] = useState(initial.published);
  const [editLang, setEditLang] = useState<Lang>(initial.defaultLang === "cn" ? "cn" : "en");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const previewRef = useRef<HTMLIFrameElement>(null);

  // structuredClone keeps updates immutable without deep-spread boilerplate.
  const patch = (mut: (d: MockData) => void) =>
    setDraft((prev) => { const d = structuredClone(prev); mut(d); return d; });

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    const res = await saveSite({ data: draft, theme, defaultLang, published });
    setSaving(false);
    if (res.ok) {
      setSaved(true);
      if (previewRef.current) previewRef.current.src = `/@${username}?preview=1&t=${Date.now()}`;
      setTimeout(() => setSaved(false), 2000);
    } else {
      alert(res.error || "Save failed");
    }
  }

  const L = editLang;

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-6">
      {/* header */}
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="tap rounded-full px-[14px] py-[8px] font-semibold" style={{ border: "1px solid var(--color-line)", background: "var(--color-card)", color: "var(--color-txt)", fontSize: 13 }}>← Dashboard</Link>
          <span className="font-display" style={{ fontSize: 18, color: "var(--color-txt)" }}>Edit · @{username}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-[2px] rounded-full p-[3px]" style={{ background: "var(--color-card)", border: "1px solid var(--color-line)" }}>
            {(["en", "cn"] as Lang[]).map((l) => (
              <button key={l} type="button" onClick={() => setEditLang(l)} className="tap rounded-full px-[13px] py-[6px] font-bold" style={{ fontSize: 12, background: editLang === l ? "var(--color-sel-bg)" : "transparent", color: editLang === l ? "var(--color-sel-ink)" : "var(--color-txt-dim)" }}>
                {l === "cn" ? "中文" : "EN"}
              </button>
            ))}
          </div>
          {saved && <span style={{ fontSize: 13, color: "var(--color-neon-green)", fontWeight: 600 }}>Saved ✓</span>}
          <button type="button" onClick={handleSave} disabled={saving} className="tap rounded-full px-[20px] py-[10px] font-display" style={{ background: "var(--color-sel-bg)", color: "var(--color-sel-ink)", fontSize: 14, opacity: saving ? 0.6 : 1 }}>
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </header>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* form */}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <Section title="Settings">
            <SelectField label="Theme" value={theme} options={["cyber", "warm"] as const} onChange={setTheme} />
            <SelectField label="Default language" value={defaultLang} options={["en", "cn"] as const} onChange={setDefaultLang} />
            <label className="flex items-center gap-[10px]" style={{ fontSize: 14, color: "var(--color-txt)" }}>
              <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} /> Published (visible at /@{username})
            </label>
          </Section>

          <Section title="Identity">
            <ImageField label="Avatar" value={draft.profile.avatarImage} onChange={(url) => patch((d) => { d.profile.avatarImage = url; })} />
            <TextField label="Name" value={draft.profile.name} onChange={(v) => patch((d) => { d.profile.name = v; })} />
            <TextField label="Handle" value={draft.profile.handle} onChange={(v) => patch((d) => { d.profile.handle = v; })} />
            <LField label="Status" value={draft.profile.status} lang={L} onChange={(v) => patch((d) => { d.profile.status = v; })} />
            <LField label="Bio" value={draft.profile.bio} lang={L} multiline onChange={(v) => patch((d) => { d.profile.bio = v; })} />
            <LField label="Cover tagline" value={draft.profile.roles} lang={L} multiline onChange={(v) => patch((d) => { d.profile.roles = v; })} />
            <TextField label={`Role chips (comma-separated · ${L.toUpperCase()})`} value={csv(draft.profile.rolesList[L])} onChange={(v) => patch((d) => { d.profile.rolesList[L] = fromCsv(v); })} />
            <LField label="Location" value={draft.profile.location.label} lang={L} onChange={(v) => patch((d) => { d.profile.location.label = v; })} />
            <TextField label="Timezone" value={draft.profile.location.tz} onChange={(v) => patch((d) => { d.profile.location.tz = v; })} />
            <div className="grid grid-cols-3 gap-[10px]">
              <TextField label="Followers" value={draft.profile.stats.followers} onChange={(v) => patch((d) => { d.profile.stats.followers = v; })} />
              <TextField label="Works #" value={draft.profile.stats.works} onChange={(v) => patch((d) => { d.profile.stats.works = v; })} />
              <TextField label="Since" value={draft.profile.stats.since} onChange={(v) => patch((d) => { d.profile.stats.since = v; })} />
            </div>
            <NumberField label="Vibe %" value={draft.profile.vibe.percent} onChange={(v) => patch((d) => { d.profile.vibe.percent = v; })} />
            <LField label="Vibe label" value={draft.profile.vibe.label} lang={L} onChange={(v) => patch((d) => { d.profile.vibe.label = v; })} />
          </Section>

          <Section title="Vibe tags">
            <ListEditor<PersonaTag>
              label="Tags"
              items={draft.profile.tags}
              onChange={(items) => patch((d) => { d.profile.tags = items; })}
              create={() => ({ label: { en: "new", cn: "新" }, color: "blue" })}
              render={(item, set) => (
                <>
                  <LField label="Label" value={item.label} lang={L} onChange={(label) => set({ ...item, label })} />
                  <SelectField label="Color" value={item.color} options={NEON_COLORS} onChange={(color) => set({ ...item, color })} />
                </>
              )}
            />
          </Section>

          <Section title="Currently">
            <LField label="Currently doing" value={draft.currently.title} lang={L} onChange={(v) => patch((d) => { d.currently.title = v; })} />
            <NumberField label="Progress %" value={draft.currently.progressPercent} onChange={(v) => patch((d) => { d.currently.progressPercent = v; })} />
            <LField label="Playing" value={draft.currently.playing} lang={L} onChange={(v) => patch((d) => { d.currently.playing = v; })} />
            <LField label="Listening" value={draft.currently.listening} lang={L} onChange={(v) => patch((d) => { d.currently.listening = v; })} />
            <LField label="Based in" value={draft.currently.basedIn} lang={L} onChange={(v) => patch((d) => { d.currently.basedIn = v; })} />
          </Section>

          <Section title="Tools">
            <ListEditor<string>
              label="Toolbox"
              items={draft.tools}
              onChange={(items) => patch((d) => { d.tools = items; })}
              create={() => "New tool"}
              render={(item, set) => <TextField label="Tool" value={item} onChange={set} />}
              addLabel="Add tool"
            />
          </Section>

          <Section title="Skills">
            <ListEditor<Skill>
              label="Skills"
              items={draft.skills}
              onChange={(items) => patch((d) => { d.skills = items; })}
              create={() => ({ label: { en: "New skill", cn: "新技能" }, value: 50, color: "blue" })}
              render={(item, set) => (
                <>
                  <LField label="Label" value={item.label} lang={L} onChange={(label) => set({ ...item, label })} />
                  <NumberField label="Value %" value={item.value} onChange={(value) => set({ ...item, value })} />
                  <SelectField label="Color" value={item.color} options={NEON_COLORS} onChange={(color) => set({ ...item, color })} />
                </>
              )}
            />
          </Section>

          <Section title="Links">
            <ListEditor<SocialLink>
              label="Social links"
              items={draft.links}
              onChange={(items) => patch((d) => { d.links = items; })}
              create={() => ({ kind: "mail", label: { en: "Link", cn: "链接" }, handle: { en: "", cn: "" }, href: "", color: "blue" })}
              render={(item, set) => (
                <>
                  <SelectField label="Kind" value={item.kind} options={KINDS} onChange={(kind) => set({ ...item, kind })} />
                  <LField label="Label" value={item.label} lang={L} onChange={(label) => set({ ...item, label })} />
                  <LField label="Handle" value={item.handle} lang={L} onChange={(handle) => set({ ...item, handle })} />
                  <TextField label="URL" value={item.href} onChange={(href) => set({ ...item, href })} />
                  <SelectField label="Color" value={item.color} options={LINK_COLORS} onChange={(color) => set({ ...item, color })} />
                </>
              )}
            />
          </Section>

          <Section title="Works">
            <ListEditor<Work>
              label="Portfolio"
              items={draft.works}
              onChange={(items) => patch((d) => { d.works = items; })}
              create={() => ({ id: "w" + Date.now(), category: "Art", color: "pink", span: 1, aspect: "1/1", likes: "0", views: "0", title: { en: "New work", cn: "新作品" }, tag: { en: "", cn: "" }, desc: { en: "", cn: "" } })}
              addLabel="Add work"
              render={(item, set) => (
                <>
                  <ImageField label="Cover" value={item.image} onChange={(image) => set({ ...item, image })} />
                  <LField label="Title" value={item.title} lang={L} onChange={(title) => set({ ...item, title })} />
                  <LField label="Tagline" value={item.tag} lang={L} onChange={(tag) => set({ ...item, tag })} />
                  <LField label="Description" value={item.desc} lang={L} multiline onChange={(desc) => set({ ...item, desc })} />
                  <div className="grid grid-cols-2 gap-[10px]">
                    <SelectField label="Category" value={item.category} options={CATEGORIES} onChange={(category) => set({ ...item, category })} />
                    <SelectField label="Color" value={item.color} options={NEON_COLORS} onChange={(color) => set({ ...item, color })} />
                    <TextField label="Likes" value={item.likes} onChange={(likes) => set({ ...item, likes })} />
                    <TextField label="Views" value={item.views} onChange={(views) => set({ ...item, views })} />
                    <SelectField label="Width" value={item.span === 2 ? "2" : "1"} options={["1", "2"] as const} onChange={(s) => set({ ...item, span: s === "2" ? 2 : 1 })} />
                  </div>
                </>
              )}
            />
          </Section>

          <Section title="Extras">
            <TextField label="Now playing — track" value={draft.nowPlaying.track} onChange={(v) => patch((d) => { d.nowPlaying.track = v; })} />
            <TextField label="Now playing — artist" value={draft.nowPlaying.artist} onChange={(v) => patch((d) => { d.nowPlaying.artist = v; })} />
            <ImageField label="Album art" value={draft.nowPlaying.albumImage} onChange={(url) => patch((d) => { d.nowPlaying.albumImage = url; })} />
            <LField label="Latest drop — title" value={draft.latestDrop.title} lang={L} onChange={(v) => patch((d) => { d.latestDrop.title = v; })} />
            <ImageField label="Latest drop — image" value={draft.latestDrop.image} onChange={(url) => patch((d) => { d.latestDrop.image = url; })} />
            <div className="grid grid-cols-2 gap-[10px]">
              <TextField label="Latest likes" value={draft.latestDrop.likes} onChange={(v) => patch((d) => { d.latestDrop.likes = v; })} />
              <TextField label="Latest views" value={draft.latestDrop.views} onChange={(v) => patch((d) => { d.latestDrop.views = v; })} />
            </div>
            <TextField label="Visitors count" value={draft.visitors.count} onChange={(v) => patch((d) => { d.visitors.count = v; })} />
            <LField label="Visitors delta" value={draft.visitors.delta} lang={L} onChange={(v) => patch((d) => { d.visitors.delta = v; })} />
            <LField label="Brain note" value={draft.brainNote.body} lang={L} multiline onChange={(v) => patch((d) => { d.brainNote.body = v; })} />
            <LField label="Brain note — time" value={draft.brainNote.timeAgo} lang={L} onChange={(v) => patch((d) => { d.brainNote.timeAgo = v; })} />
            <TextField label={`Brain note tags (comma-separated · ${L.toUpperCase()})`} value={csv(draft.brainNote.tags[L])} onChange={(v) => patch((d) => { d.brainNote.tags[L] = fromCsv(v); })} />
            <LField label="Commission line" value={draft.commission.slotsPhrase} lang={L} onChange={(v) => patch((d) => { d.commission.slotsPhrase = v; })} />
            <div className="grid grid-cols-2 gap-[10px]">
              <NumberField label="Slots left" value={draft.commission.slotsLeft} max={99} onChange={(v) => patch((d) => { d.commission.slotsLeft = v; })} />
              <TextField label="Price from" value={draft.commission.priceFrom} onChange={(v) => patch((d) => { d.commission.priceFrom = v; })} />
            </div>
          </Section>
        </div>

        {/* preview */}
        <aside className="lg:w-[400px] lg:shrink-0">
          <div className="lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-[var(--radius-wc)]" style={{ border: "1px solid var(--color-line)" }}>
              <div className="flex items-center justify-between px-[14px] py-[10px]" style={{ borderBottom: "1px solid var(--color-line)", background: "var(--color-card)" }}>
                <span style={{ fontSize: 12.5, color: "var(--color-txt-dim)", fontWeight: 600 }}>preview · saved version</span>
                <Link href={`/@${username}`} target="_blank" style={{ fontSize: 12.5, color: "var(--color-neon-blue)", fontWeight: 600 }}>open ↗</Link>
              </div>
              <iframe ref={previewRef} src={`/@${username}?preview=1`} title="Preview" className="block w-full" style={{ height: 720, border: "none", background: "var(--color-bg)" }} />
            </div>
            <p className="mt-2" style={{ fontSize: 12, color: "var(--color-txt-dim)" }}>Preview updates when you Save.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
