"use server";

import { requireUser } from "./auth";
import { updateSite, updateSitePublished } from "./db/sites";
import type { MockData } from "./types";

export type SavePayload = {
  data: MockData;
  theme: string;
  defaultLang: string;
  published: boolean;
};

export type SaveResult = { ok: boolean; error?: string };

// Persist the whole site. Light server-side guards (don't trust the client):
// clamp theme/lang to known values and cap the JSON size.
export async function saveSite(payload: SavePayload): Promise<SaveResult> {
  const user = await requireUser();

  const theme = payload.theme === "warm" ? "warm" : "cyber";
  const defaultLang = payload.defaultLang === "cn" ? "cn" : "en";
  const published = !!payload.published;

  if (!payload.data || typeof payload.data !== "object") {
    return { ok: false, error: "Invalid data" };
  }
  if (JSON.stringify(payload.data).length > 400_000) {
    return { ok: false, error: "Content too large" };
  }

  try {
    await updateSite(user.id, { data: payload.data, theme, defaultLang, published });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Save failed" };
  }
}

/** Quick publish/unpublish from the owner bar. */
export async function setPublished(published: boolean): Promise<SaveResult> {
  const user = await requireUser();
  try {
    await updateSitePublished(user.id, !!published);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed" };
  }
}
