import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { cmsEntries } from "@/db/schema";
import { getDb } from "@/lib/db";
import type { CmsEntry } from "@/lib/cms-types";

function serialize(row: typeof cmsEntries.$inferSelect): CmsEntry {
  return { ...row, type: row.type as CmsEntry["type"], updatedAt: row.updatedAt.toISOString() };
}
export async function listCms(publishedOnly = true): Promise<CmsEntry[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const rows = await getDb().select().from(cmsEntries)
      .where(publishedOnly ? eq(cmsEntries.published, true) : undefined)
      .orderBy(desc(cmsEntries.updatedAt));
    return rows.map(serialize);
  } catch (error) {
    if (!publishedOnly) throw error;
    return [];
  }
}
export async function findCms(type: CmsEntry["type"], slug: string) {
  if (!process.env.DATABASE_URL) return null;
  try {
    const [row] = await getDb().select().from(cmsEntries).where(and(
      eq(cmsEntries.type, type), eq(cmsEntries.slug, slug), eq(cmsEntries.published, true)
    )).limit(1);
    return row ? serialize(row) : null;
  } catch { return null; }
}


import { cache } from "react";
import { seedEntries } from "@/lib/cms-seed";
export type PublicContent = { entries: CmsEntry[]; hidden: { type: CmsEntry["type"]; slug: string }[] };
export const getPublicContent = cache(async (): Promise<PublicContent> => {
  try {
    const rows = await listCms(false);
    const builtins = new Set(seedEntries().map(e => e.type + ":" + e.slug));
    return {
      entries: rows.filter(e => e.published),
      hidden: rows.filter(e => !e.published && builtins.has(e.type + ":" + e.slug))
        .map(({ type, slug }) => ({ type, slug }))
    };
  } catch { return { entries: [], hidden: [] }; }
});
