import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { signOutAction } from "@/lib/auth-actions";
import { getSiteByUserId } from "@/lib/db/sites";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard · personaWeb" };

export default async function DashboardPage() {
  const user = await requireUser();
  const url = `/@${user.username}`;
  const site = await getSiteByUserId(user.id);
  const published = site?.published ?? false;

  return (
    <div className="mx-auto max-w-[1100px] px-6 py-10">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-[8px] font-display" style={{ fontSize: 15, color: "var(--color-txt)" }}>
          <span style={{ color: "var(--color-neon-blue)" }}>✦</span> personaWeb
        </div>
        <form action={signOutAction}>
          <button type="submit" className="tap rounded-full px-[16px] py-[9px] font-semibold" style={{ border: "1px solid var(--color-line)", background: "var(--color-card)", color: "var(--color-txt)", fontSize: 13.5 }}>
            Sign out
          </button>
        </form>
      </header>

      <div className="flex flex-wrap items-center gap-[14px]">
        <h1 className="font-display uppercase" style={{ fontSize: 40, lineHeight: 0.95, color: "var(--color-txt)", letterSpacing: "-.02em" }}>
          your page<span style={{ color: "var(--color-neon-pink)" }}>.</span>
        </h1>
        <span className="flex items-center gap-[6px] rounded-full px-[12px] py-[6px]" style={{ background: "var(--color-card)", border: "1px solid var(--color-line)", fontSize: 12.5, fontWeight: 700, color: "var(--color-txt)" }}>
          <span className="inline-block rounded-full" style={{ width: 8, height: 8, background: published ? "var(--color-neon-green)" : "var(--color-neon-yellow)" }} />
          {published ? "LIVE" : "DRAFT"}
        </span>
      </div>
      <p className="mt-3" style={{ color: "var(--color-text-soft)", fontSize: 15 }}>
        {published ? "Live at " : "Will be live at "}
        <Link href={url} style={{ color: "var(--color-neon-blue)", fontWeight: 600 }}>personaweb{url}</Link>
        {!published && " — publish it from your site or the editor."}
      </p>

      <div className="mt-7 flex flex-wrap gap-[12px]">
        <Link href={url} target="_blank" className="tap flex h-[48px] items-center rounded-full px-[20px] font-display" style={{ background: "var(--color-sel-bg)", color: "var(--color-sel-ink)", fontSize: 15 }}>
          Open my site ↗
        </Link>
        <Link href="/dashboard/edit" className="tap flex h-[48px] items-center rounded-full px-[20px] font-semibold" style={{ border: "1px solid var(--color-line)", background: "var(--color-card)", color: "var(--color-txt)", fontSize: 14 }}>
          Edit my page
        </Link>
      </div>

      {/* live preview of the user's public site */}
      <div className="mt-8 overflow-hidden rounded-[var(--radius-wc)]" style={{ border: "1px solid var(--color-line)" }}>
        <div className="flex items-center gap-[8px] px-[16px] py-[10px]" style={{ borderBottom: "1px solid var(--color-line)", background: "var(--color-card)" }}>
          <span className="inline-block rounded-full" style={{ width: 10, height: 10, background: "var(--color-neon-pink)" }} />
          <span style={{ fontSize: 12.5, color: "var(--color-txt-dim)", fontWeight: 600 }}>preview · {url}</span>
        </div>
        <iframe src={`${url}?preview=1`} title="Your site preview" className="block w-full" style={{ height: 760, border: "none", background: "var(--color-bg)" }} />
      </div>
    </div>
  );
}
