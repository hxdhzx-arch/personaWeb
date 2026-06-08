import "server-only";
import { eq, sql } from "drizzle-orm";
import { ensureReady, getDb, schema } from "./client";
import type { MockData } from "../types";

export async function getSiteByUserId(userId: string) {
  await ensureReady();
  const rows = await getDb().select().from(schema.sites).where(eq(schema.sites.userId, userId)).limit(1);
  return rows[0] ?? null;
}

export async function updateSitePublished(userId: string, published: boolean) {
  await ensureReady();
  await getDb()
    .update(schema.sites)
    .set({ published, updatedAt: sql`now()` })
    .where(eq(schema.sites.userId, userId));
}

export async function updateSite(
  userId: string,
  patch: { data: MockData; theme: string; defaultLang: string; published: boolean },
) {
  await ensureReady();
  await getDb()
    .update(schema.sites)
    .set({
      data: patch.data,
      theme: patch.theme,
      defaultLang: patch.defaultLang,
      published: patch.published,
      updatedAt: sql`now()`,
    })
    .where(eq(schema.sites.userId, userId));
}
