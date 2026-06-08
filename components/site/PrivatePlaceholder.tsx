import Link from "next/link";
import { Star } from "@/components/primitives/icons";

// Shown to visitors when a site exists but isn't published yet.
export function PrivatePlaceholder({ username }: { username: string }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center" style={{ background: "#000" }}>
      <div style={{ animation: "float 6s ease-in-out infinite" }}>
        <Star size={120} color="var(--color-neon-pink)" />
      </div>
      <h1 className="mt-8 font-display uppercase" style={{ fontSize: 32, color: "#fff", letterSpacing: "-.02em" }}>
        not live yet<span style={{ color: "var(--color-neon-pink)" }}>.</span>
      </h1>
      <p className="mt-3" style={{ fontSize: 15, color: "#b9b9b9", maxWidth: 360 }}>
        <b style={{ color: "#fff" }}>@{username}</b> hasn’t published their personaWeb page yet. Check back soon ✦
      </p>
      <div className="mt-8 flex items-center gap-[16px]" style={{ fontSize: 14 }}>
        <Link href="/" style={{ color: "var(--color-neon-blue)", fontWeight: 600 }}>← personaWeb</Link>
        <Link href="/sign-in" style={{ color: "#cfcfcf", fontWeight: 600 }}>Is this you? Sign in</Link>
      </div>
    </main>
  );
}
