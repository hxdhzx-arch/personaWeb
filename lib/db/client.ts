import "server-only";
import { PGlite } from "@electric-sql/pglite";
import { drizzle, type PgliteDatabase } from "drizzle-orm/pglite";
import { sql, eq } from "drizzle-orm";
import * as schema from "./schema";
import { mockData } from "../mock-profile";

// ─────────────────────────────────────────────────────────────────────────
// LOCAL DEV DATABASE — PGlite (in-process Postgres, persisted to ./.pgdata).
// Same Postgres dialect as Neon, so going to production is a one-file swap:
// replace getDb() with a Neon driver + DATABASE_URL (drizzle-orm/neon-http)
// and drop ensureReady()'s table creation in favour of drizzle migrations.
// PGlite writes to the local filesystem, so it is dev-only (not serverless).
// ─────────────────────────────────────────────────────────────────────────

type DB = PgliteDatabase<typeof schema>;

// Reuse one instance across HMR / route invocations (avoids re-opening the
// PGlite data dir, which is single-writer).
const globalForDb = globalThis as unknown as {
  __personaDb?: DB;
  __personaReady?: Promise<void>;
};

function getDb(): DB {
  if (!globalForDb.__personaDb) {
    const client = new PGlite("./.pgdata");
    globalForDb.__personaDb = drizzle(client, { schema });
  }
  return globalForDb.__personaDb;
}

async function init(): Promise<void> {
  const db = getDb();
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS users (
      id text PRIMARY KEY,
      email text,
      username text NOT NULL UNIQUE,
      plan text DEFAULT 'free',
      created_at timestamptz DEFAULT now()
    );
  `);
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS sites (
      id text PRIMARY KEY,
      user_id text,
      username text NOT NULL UNIQUE,
      published boolean DEFAULT true,
      theme text DEFAULT 'cyber',
      default_lang text DEFAULT 'en',
      data jsonb NOT NULL,
      updated_at timestamptz DEFAULT now()
    );
  `);

  // Seed the demo "mika" site from the existing mock data (idempotent).
  const existing = await db.select().from(schema.sites).where(eq(schema.sites.username, "mika")).limit(1);
  if (existing.length === 0) {
    await db.insert(schema.users).values({ id: "u_mika", email: "hey@mika.exe", username: "mika" }).onConflictDoNothing();
    await db.insert(schema.sites).values({
      id: "s_mika",
      userId: "u_mika",
      username: "mika",
      published: true,
      theme: "cyber",
      defaultLang: "en",
      data: mockData,
    }).onConflictDoNothing();
  }
}

/** Ensure tables exist and the demo site is seeded. Runs once per process. */
export function ensureReady(): Promise<void> {
  if (!globalForDb.__personaReady) {
    globalForDb.__personaReady = init();
  }
  return globalForDb.__personaReady;
}

export { getDb, schema };
