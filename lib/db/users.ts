import "server-only";
import { eq, or } from "drizzle-orm";
import { ensureReady, getDb, schema } from "./client";
import { buildStarterData } from "../starter-site";

const USERNAME_RE = /^[a-z0-9_]{3,20}$/;

// Block route-conflicting and sensitive names (the public site lives at the
// top-level /[username], so these would collide with real routes).
const RESERVED = new Set([
  "admin", "api", "app", "dashboard", "sign-in", "sign-up", "signin", "signup",
  "login", "logout", "settings", "account", "about", "help", "support",
  "preview", "terms", "privacy", "static", "public", "_next", "root", "me",
]);

export class UsernameError extends Error {}

export async function getUserById(id: string) {
  await ensureReady();
  const rows = await getDb().select().from(schema.users).where(eq(schema.users.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function getUserByUsername(username: string) {
  await ensureReady();
  const rows = await getDb().select().from(schema.users).where(eq(schema.users.username, username)).limit(1);
  return rows[0] ?? null;
}

export async function isUsernameAvailable(username: string): Promise<boolean> {
  if (!USERNAME_RE.test(username) || RESERVED.has(username)) return false;
  await ensureReady();
  const rows = await getDb().select({ u: schema.sites.username }).from(schema.sites).where(eq(schema.sites.username, username)).limit(1);
  return rows.length === 0;
}

export async function createAccount({
  displayName,
  email,
  username,
}: {
  displayName: string;
  email: string;
  username: string;
}): Promise<{ id: string; username: string }> {
  await ensureReady();
  if (!USERNAME_RE.test(username)) {
    throw new UsernameError("Username must be 3–20 chars: lowercase letters, numbers, or _");
  }
  if (RESERVED.has(username)) throw new UsernameError("That username is reserved");

  const taken = await getDb().select({ u: schema.sites.username }).from(schema.sites).where(eq(schema.sites.username, username)).limit(1);
  if (taken.length > 0) throw new UsernameError("That username is already taken");

  const id = "u_" + crypto.randomUUID();
  await getDb().insert(schema.users).values({ id, email: email || null, username });
  await getDb().insert(schema.sites).values({
    id: "s_" + crypto.randomUUID(),
    userId: id,
    username,
    published: false, // new sites start as a private draft; owner publishes when ready
    theme: "cyber",
    defaultLang: "en",
    data: buildStarterData(displayName, username),
  });
  return { id, username };
}

/** Dev login lookup (no password yet — Clerk replaces this in production). */
export async function findUserForLogin(identifier: string) {
  await ensureReady();
  const v = identifier.trim();
  const rows = await getDb()
    .select()
    .from(schema.users)
    .where(or(eq(schema.users.username, v.toLowerCase()), eq(schema.users.email, v)))
    .limit(1);
  return rows[0] ?? null;
}
