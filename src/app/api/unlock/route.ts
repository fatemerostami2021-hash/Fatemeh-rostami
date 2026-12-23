import { NextResponse } from "next/server";
import { scrypt as cb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { and, eq, sql } from "drizzle-orm";
import { adminAttempts, cmsEntries } from "@/db/schema";
import { getDb } from "@/lib/db";
import { privateKey, sameOrigin } from "@/lib/admin-auth";
import type { CmsData } from "@/lib/cms-types";

export const runtime = "nodejs";
const scrypt = promisify(cb);
const fail = (status: number) => NextResponse.json({ error: status }, { status });
export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail(403);
  try {
    const raw = await request.text();
    if (raw.length > 1024) return fail(413);
    const { id, password, locale } = JSON.parse(raw);
    if (!/^[0-9a-f-]{36}$/i.test(id) || typeof password !== "string" || password.length > 128) return fail(400);
    const db = getDb();
    const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "local";
    const later = new Date(Date.now() + 15 * 60 * 1000);
    const [attempt] = await db.insert(adminAttempts).values({ key: privateKey("unlock:" + ip), hits: 1, expiresAt: later })
      .onConflictDoUpdate({ target: adminAttempts.key, set: {
        hits: sql`case when ${adminAttempts.expiresAt} <= now() then 1 else ${adminAttempts.hits} + 1 end`,
        expiresAt: sql`case when ${adminAttempts.expiresAt} <= now() then ${later} else ${adminAttempts.expiresAt} end`
      } }).returning();
    if (attempt.hits > 10) return fail(429);
    const [row] = await db.select().from(cmsEntries).where(and(eq(cmsEntries.id, id), eq(cmsEntries.published, false))).limit(1);
    const data = row?.data as CmsData | undefined;
    const [, salt, hash] = data?.passwordHash?.split(":") ?? [];
    if (!data || !salt || !hash) return fail(401);
    if (!timingSafeEqual(await scrypt(password, salt, 64) as Buffer, Buffer.from(hash, "hex"))) return fail(401);
    const text = data[locale === "en" ? "en" : "fa"];
    return NextResponse.json({ ...text, image: data.image, url: data.url }, { headers: { "Cache-Control": "no-store" } });
  } catch { return fail(503); }
}
