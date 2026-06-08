import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { Star } from "@/components/primitives/icons";

export const dynamic = "force-dynamic";

const FEATURES = [
  { c: "var(--color-neon-pink)", t: "Pick a vibe", d: "Two bold themes — neon Cyber or warm Journal — one click to switch." },
  { c: "var(--color-neon-blue)", t: "Show your works", d: "A bento gallery for your art, projects, links and whatever you make." },
  { c: "var(--color-neon-green)", t: "One link to share", d: "Everything lives at personaweb/@you. Share it anywhere." },
  { c: "var(--color-neon-yellow)", t: "Bilingual ready", d: "Write in English, 中文, or both — your visitors pick." },
];

export default async function Landing() {
  const user = await getCurrentUser();

  return (
    <main className="mx-auto max-w-[1080px] px-6">
      {/* nav */}
      <nav className="flex items-center justify-between py-6">
        <div className="flex items-center gap-[8px] font-display" style={{ fontSize: 16, color: "var(--color-txt)" }}>
          <span style={{ color: "var(--color-neon-blue)" }}>✦</span> personaWeb
        </div>
        <div className="flex items-center gap-[14px]">
          <Link href="/@mika" style={{ fontSize: 14, fontWeight: 600, color: "var(--color-txt-dim)" }}>Demo</Link>
          {user ? (
            <Link href="/dashboard" className="tap rounded-full px-[16px] py-[9px] font-semibold" style={{ background: "var(--color-sel-bg)", color: "var(--color-sel-ink)", fontSize: 14 }}>Dashboard</Link>
          ) : (
            <>
              <Link href="/sign-in" style={{ fontSize: 14, fontWeight: 600, color: "var(--color-txt)" }}>Sign in</Link>
              <Link href="/sign-up" className="tap rounded-full px-[16px] py-[9px] font-semibold" style={{ background: "var(--color-sel-bg)", color: "var(--color-sel-ink)", fontSize: 14 }}>Make your page</Link>
            </>
          )}
        </div>
      </nav>

      {/* hero */}
      <section className="relative grid items-center gap-8 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div>
          <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--color-neon-blue)" }}>
            your own personal homepage
          </span>
          <h1 className="mt-4 font-display uppercase" style={{ fontSize: 72, lineHeight: 0.9, color: "var(--color-txt)", letterSpacing: "-.02em" }}>
            your corner<br />of the net<span style={{ color: "var(--color-neon-pink)" }}>.</span>
          </h1>
          <p className="mt-6 max-w-[460px]" style={{ fontSize: 17, lineHeight: 1.55, color: "var(--color-text-soft)" }}>
            Spin up a bold personal site in minutes. Works, links, vibe — all yours.
            Pick a theme, make it you, share one link.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-[12px]">
            <Link href={user ? "/dashboard" : "/sign-up"} className="tap flex h-[56px] items-center rounded-full px-[26px] font-display" style={{ background: "var(--color-sel-bg)", color: "var(--color-sel-ink)", fontSize: 16 }}>
              {user ? "Go to dashboard" : "Make your page"}
            </Link>
            <Link href="/@mika" className="tap flex h-[56px] items-center rounded-full px-[24px] font-semibold" style={{ border: "1px solid var(--color-line)", background: "var(--color-card)", color: "var(--color-txt)", fontSize: 15 }}>
              See a live demo ↗
            </Link>
          </div>
        </div>
        <div className="hidden justify-center md:flex">
          <div style={{ animation: "float 6s ease-in-out infinite" }}>
            <div style={{ animation: "spin-slow 36s linear infinite" }}>
              <Star size={260} color="var(--color-neon-pink)" />
            </div>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="grid gap-[14px] py-10 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <div key={f.t} className="rounded-[var(--radius-wc)] p-[20px]" style={{ background: "var(--color-card)", border: "1px solid var(--color-line)" }}>
            <span className="inline-block rounded-full" style={{ width: 12, height: 12, background: f.c }} />
            <div className="mt-4 font-display" style={{ fontSize: 18, color: "var(--color-txt)" }}>{f.t}</div>
            <p className="mt-2" style={{ fontSize: 14, lineHeight: 1.5, color: "var(--color-text-soft)" }}>{f.d}</p>
          </div>
        ))}
      </section>

      {/* cta band */}
      <section className="my-10 flex flex-col items-center gap-5 rounded-[var(--radius-wc)] px-6 py-14 text-center" style={{ background: "var(--color-neon-pink)", color: "var(--color-ink)" }}>
        <h2 className="font-display uppercase" style={{ fontSize: 40, lineHeight: 0.95, color: "var(--color-ink)", letterSpacing: "-.02em" }}>
          ready to make yours?
        </h2>
        <Link href={user ? "/dashboard" : "/sign-up"} className="tap flex h-[56px] items-center rounded-full px-[28px] font-display" style={{ background: "var(--color-ink)", color: "var(--color-neon-pink)", fontSize: 16 }}>
          {user ? "Go to dashboard" : "Make your page — free"}
        </Link>
      </section>

      {/* footer */}
      <footer className="flex items-center justify-between py-8" style={{ borderTop: "1px solid var(--color-line)" }}>
        <span className="font-display" style={{ fontSize: 14, color: "var(--color-txt)" }}>
          <span style={{ color: "var(--color-neon-blue)" }}>✦</span> personaWeb
        </span>
        <span style={{ fontSize: 12.5, color: "var(--color-txt-dim)" }}>made with chaos · 2026</span>
      </footer>
    </main>
  );
}
