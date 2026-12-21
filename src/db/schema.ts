import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const contactRequests = pgTable("contact_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

import { boolean, integer, uniqueIndex } from "drizzle-orm/pg-core";

export const articleRatings = pgTable("article_ratings", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull(),
  visitor: uuid("visitor").notNull(),
  stars: integer("stars").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, t => [uniqueIndex("article_ratings_visitor_idx").on(t.slug, t.visitor)]);

export const articleComments = pgTable("article_comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull(),
  visitor: uuid("visitor").notNull(),
  name: varchar("name", { length: 80 }).notNull(),
  message: text("message").notNull(),
  approved: boolean("approved").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, t => [uniqueIndex("article_comments_visitor_idx").on(t.slug, t.visitor)]);

import { jsonb, customType } from "drizzle-orm/pg-core";
import type { CmsData } from "@/lib/cms-types";
const bytea = customType<{ data: Buffer; driverData: Buffer }>({ dataType() { return "bytea"; } });

export const cmsEntries = pgTable("cms_entries", {
  id: uuid("id").defaultRandom().primaryKey(),
  type: varchar("type", { length: 12 }).notNull(),
  slug: varchar("slug", { length: 150 }).notNull(),
  category: varchar("category", { length: 30 }).notNull(),
  published: boolean("published").default(false).notNull(),
  data: jsonb("data").$type<CmsData>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
}, t => [uniqueIndex("cms_entries_type_slug_idx").on(t.type, t.slug)]);
export const cmsMedia = pgTable("cms_media", {
  id: uuid("id").defaultRandom().primaryKey(),
  bytes: bytea("bytes").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
export const adminAttempts = pgTable("admin_attempts", {
  key: varchar("key", { length: 100 }).primaryKey(),
  hits: integer("hits").default(1).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});
