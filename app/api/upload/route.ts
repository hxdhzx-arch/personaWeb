import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { getCurrentUser } from "@/lib/auth";

// LOCAL DEV upload: writes into public/uploads and returns a public URL.
// Production swaps this for Vercel Blob (public/ isn't writable on serverless).
export const runtime = "nodejs";

const ACCEPT = ["image/png", "image/jpeg", "image/webp", "image/avif"];
const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Not signed in" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return Response.json({ error: "No file" }, { status: 400 });
  if (!ACCEPT.includes(file.type)) return Response.json({ error: "Use PNG, JPEG, WebP or AVIF" }, { status: 400 });
  if (file.size > MAX_BYTES) return Response.json({ error: "Max 4MB" }, { status: 400 });

  const ext = file.type.split("/")[1].replace("+xml", "");
  const name = `up_${user.id.slice(0, 8)}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const dir = join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, name), Buffer.from(await file.arrayBuffer()));

  return Response.json({ url: `/uploads/${name}` });
}
