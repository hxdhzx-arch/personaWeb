import { eq } from "drizzle-orm";
import type { MockData } from "./types";
import type { Lang } from "./i18n";
import { ensureReady, getDb, schema } from "./db/client";

export type PublicSite = {
  data: MockData;
  theme: "cyber" | "warm";
  defaultLang: Lang;
  published: boolean;
};

// Single data-access seam. Reads a real database (PGlite locally, Neon in
// production). Swapping the data source = editing this file only; every
// component keeps consuming the same MockData shape.
export async function getSite(username = "mika"): Promise<PublicSite | null> {
  await ensureReady();
  const rows = await getDb()
    .select({
      data: schema.sites.data,
      theme: schema.sites.theme,
      defaultLang: schema.sites.defaultLang,
      published: schema.sites.published,
    })
    .from(schema.sites)
    .where(eq(schema.sites.username, username))
    .limit(1);

  const row = rows[0];
  if (!row) return null;
  return {
    data: row.data,
    theme: row.theme === "warm" ? "warm" : "cyber",
    defaultLang: row.defaultLang === "cn" ? "cn" : "en",
    published: row.published ?? true,
  };
}

/** Convenience: just the renderable content. */
export async function getProfile(username = "mika"): Promise<MockData | null> {
  return (await getSite(username))?.data ?? null;
}
