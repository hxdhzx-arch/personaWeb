import { ImageResponse } from "next/og";
import { getSite } from "@/lib/get-profile";
import { tx } from "@/lib/i18n";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const alt = "personaWeb";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function handleFrom(raw: string): string {
  return decodeURIComponent(raw).replace(/^@/, "");
}

export default async function Image({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const site = await getSite(handleFrom(username));

  const warm = site?.theme === "warm";
  const bg = warm ? "#ECE8E2" : "#0A0A0A";
  const fg = warm ? "#23201B" : "#F4F4F4";
  const accent = warm ? "#F4B931" : "#FF4DBE";
  const blue = warm ? "#6E8FA6" : "#2E8BFF";
  const dim = warm ? "#5E594F" : "#8C8C8C";

  const name = (site?.data.profile.name ?? "personaWeb").slice(0, 22);
  const handle = site?.data.profile.handle ?? "@you";
  const tagline = (site ? tx(site.data.profile.roles, site.defaultLang) : "make your own corner of the net.").slice(0, 88);
  const nameSize = name.length > 13 ? 88 : 116;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: bg,
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* accent diamond */}
        <div style={{ position: "absolute", top: 70, right: 84, width: 170, height: 170, background: accent, transform: "rotate(45deg)", borderRadius: 40 }} />

        <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontWeight: 800, color: fg }}>
          <div style={{ width: 20, height: 20, background: blue, borderRadius: 5, transform: "rotate(45deg)", marginRight: 14 }} /> personaWeb
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: nameSize, fontWeight: 900, color: fg, lineHeight: 1, letterSpacing: "-3px", textTransform: "uppercase" }}>
            {name}
            <span style={{ color: accent }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 34, fontWeight: 700, color: blue }}>{handle}</div>
          <div style={{ display: "flex", marginTop: 14, fontSize: 27, color: dim, maxWidth: 920 }}>{tagline}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
