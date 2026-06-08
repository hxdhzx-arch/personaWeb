import { pgTable, text, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import type { MockData } from "../types";

// Multi-tenant schema. M1 only reads `sites`; `users` is here so M2 (auth)
// slots in cleanly. `data` stores the whole MockData shape as JSONB, so the
// existing components render any user's site with zero changes.

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email"),
  username: text("username").notNull().unique(),
  plan: text("plan").default("free"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const sites = pgTable("sites", {
  id: text("id").primaryKey(),
  userId: text("user_id"),
  username: text("username").notNull().unique(),
  published: boolean("published").default(true),
  theme: text("theme").default("cyber"),
  defaultLang: text("default_lang").default("en"),
  data: jsonb("data").$type<MockData>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export type SiteRow = typeof sites.$inferSelect;
