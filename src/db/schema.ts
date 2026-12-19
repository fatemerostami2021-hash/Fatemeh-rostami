import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const contactRequests = pgTable("contact_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

import { boolean, integer, uniqueIndex } from "drizzle-orm/pg-core";

export const articleComments = pgTable("article_comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull(),
  visitor: uuid("visitor").notNull(),
  name: varchar("name", { length: 80 }).notNull(),
  message: text("message").notNull(),
  approved: boolean("approved").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, table => [uniqueIndex("article_comments_visitor_idx").on(table.slug, table.visitor)]);

export const articleRatings = pgTable("article_ratings", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull(),
  visitor: uuid("visitor").notNull(),
  stars: integer("stars").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, table => [uniqueIndex("article_ratings_visitor_idx").on(table.slug, table.visitor)]);
