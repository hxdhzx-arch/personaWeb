"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { setPublished } from "@/lib/editor-actions";

// Floating bar shown only to the site's owner while viewing their own page.
// Dark glass so it reads on any theme.
export function OwnerBar({ published }: { published: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function toggle() {
    setBusy(true);
    await setPublished(!published);
    setBusy(false);
    router.refresh();
  }

  return (
    <div
      className="fixed bottom-4 left-1/2 z-[200] flex -translate-x-1/2 items-center gap-[12px] rounded-full px-[16px] py-[10px]"
      style={{ background: "rgba(16,16,16,.92)", border: "1px solid rgba(255,255,255,.14)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: "0 18px 40px -16px rgba(0,0,0,.8)" }}
    >
      <span className="flex items-center gap-[7px]" style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>
        <span className="inline-block rounded-full" style={{ width: 8, height: 8, background: published ? "var(--color-neon-green)" : "var(--color-neon-yellow)" }} />
        Your site · {published ? "Live" : "Draft"}
      </span>
      <Link href="/dashboard/edit" className="tap rounded-full px-[13px] py-[6px] font-semibold" style={{ background: "rgba(255,255,255,.1)", color: "#fff", fontSize: 13 }}>
        Edit
      </Link>
      <button type="button" onClick={toggle} disabled={busy} className="tap rounded-full px-[14px] py-[6px] font-bold" style={{ background: "#fff", color: "#0a0a0a", fontSize: 13, opacity: busy ? 0.6 : 1 }}>
        {busy ? "…" : published ? "Unpublish" : "Publish"}
      </button>
    </div>
  );
}
