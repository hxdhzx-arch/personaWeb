// One-off generator for sample placeholder art in public/uploads.
// These stand in for real user uploads so the next/image path in <ImageSlot>
// is exercised end-to-end. Re-run with: node scripts/gen-sample-images.mjs
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "uploads");

const NEON = { pink: "#FF4DBE", blue: "#2E8BFF", green: "#3DF57A", yellow: "#E8FF00" };

const assets = [
  { file: "avatar.svg", color: NEON.pink, label: "M", w: 400, h: 400, ink: true },
  { file: "album.svg", color: NEON.pink, label: "NEON DRIFT", w: 600, h: 600, ink: true },
  { file: "latest.svg", color: NEON.green, label: "CYBER-CAT #07", w: 600, h: 400, ink: true },
  { file: "w1.svg", color: NEON.pink, label: "CYBER-CATS", w: 800, h: 450, ink: true },
  { file: "w2.svg", color: NEON.blue, label: "DREAMCORE DINER", w: 600, h: 750, ink: true },
  { file: "w3.svg", color: NEON.green, label: "NEON.CSS", w: 600, h: 750, ink: true },
  { file: "w4.svg", color: NEON.yellow, label: "STICKER PACK v3", w: 600, h: 600, ink: true },
  { file: "w5.svg", color: NEON.pink, label: "AI PORTRAIT LAB", w: 600, h: 600, ink: true },
  { file: "w6.svg", color: NEON.blue, label: "ZINE — GLITCH", w: 800, h: 450, ink: true },
  { file: "w7.svg", color: NEON.green, label: "PIXEL FAMILIARS", w: 600, h: 750, ink: true },
  { file: "w8.svg", color: NEON.yellow, label: "MOODBOARD 404", w: 600, h: 750, ink: true },
];

const svg = ({ color, label, w, h, ink }) => {
  const fg = ink ? "rgba(11,11,11,.82)" : "#ffffff";
  const fontSize = Math.round(Math.min(w, h) * 0.11);
  const star = `<path d="M0,-34 C3.4,-12 12,-3.4 34,0 C12,3.4 3.4,12 0,34 C-3.4,12 -12,3.4 -34,0 C-12,-3.4 -3.4,-12 0,-34 Z" fill="${fg}" opacity="0.9"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${color}"/>
      <stop offset="1" stop-color="#0b0b0b"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <g transform="translate(${w / 2}, ${h * 0.4})">${star}</g>
  <text x="50%" y="${h * 0.72}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${fontSize}" letter-spacing="-1" fill="${fg}">${label}</text>
</svg>`;
};

await mkdir(out, { recursive: true });
for (const a of assets) {
  await writeFile(join(out, a.file), svg(a), "utf8");
}
console.log(`wrote ${assets.length} sample images to public/uploads`);
