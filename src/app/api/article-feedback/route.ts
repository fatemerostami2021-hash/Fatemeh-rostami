import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";
import { and, desc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { articleComments, articleRatings } from "@/db/schema";
import { getDb } from "@/lib/db";
import { getPublicContent } from "@/lib/cms";
import { publicArticles } from "@/lib/public-articles";

export const runtime = "nodejs";
const validSlug = async (slug: string) => publicArticles(await getPublicContent()).some(p => p.slug === slug);
const payload = z.discriminatedUnion("type", [
  z.object({ type: z.literal("rating"), slug: z.string().max(160), stars: z.number().int().min(1).max(5) }),
  z.object({ type: z.literal("comment"), slug: z.string().max(160), name: z.string().trim().min(2).max(80), message: z.string().trim().min(5).max(2000) }),
]);
const visitorPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!await validSlug(slug)) return NextResponse.json({ error: "Unknown article" }, { status: 404 });
  try {
    const db = getDb();
    const visitor = (await cookies()).get("article_visitor")?.value;
    const [stats] = await db.select({ average: sql<number>`coalesce(avg(${articleRatings.stars}), 0)::float`, count: sql<number>`count(*)::int` }).from(articleRatings).where(eq(articleRatings.slug, slug));
    const own = visitor && visitorPattern.test(visitor) ? await db.select({ stars: articleRatings.stars }).from(articleRatings).where(and(eq(articleRatings.slug, slug), eq(articleRatings.visitor, visitor))).limit(1) : [];
    const comments = await db.select({ id: articleComments.id, name: articleComments.name, message: articleComments.message, createdAt: articleComments.createdAt }).from(articleComments).where(and(eq(articleComments.slug, slug), eq(articleComments.approved, true))).orderBy(desc(articleComments.createdAt)).limit(50);
    return NextResponse.json({ ...stats, own: own[0]?.stars ?? 0, comments }, { headers: { "Cache-Control": "no-store" } });
  } catch { return NextResponse.json({ error: "Feedback unavailable" }, { status: 503 }); }
}

export async function POST(request: Request) {
  let body: unknown;
  try { const raw = await request.text(); if (raw.length > 10000) throw new Error(); body = JSON.parse(raw); }
  catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  const parsed = payload.safeParse(body);
  if (!parsed.success || !await validSlug(parsed.data.slug)) return NextResponse.json({ error: "Invalid feedback" }, { status: 422 });
  const jar = await cookies();
  const existing = jar.get("article_visitor")?.value;
  const visitor = existing && visitorPattern.test(existing) ? existing : randomUUID();
  try {
    const db = getDb(), data = parsed.data;
    if (data.type === "rating") {
      await db.insert(articleRatings).values({ slug: data.slug, visitor, stars: data.stars }).onConflictDoUpdate({ target: [articleRatings.slug, articleRatings.visitor], set: { stars: data.stars } });
    } else {
      const inserted = await db.insert(articleComments).values({ slug: data.slug, visitor, name: data.name, message: data.message }).onConflictDoNothing().returning({ id: articleComments.id });
      if (!inserted.length) return NextResponse.json({ error: "Comment already submitted" }, { status: 409 });
    }
    const response = NextResponse.json({ ok: true }, { status: 201 });
    response.cookies.set("article_visitor", visitor, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 31536000 });
    return response;
  } catch { return NextResponse.json({ error: "Feedback unavailable" }, { status: 503 }); }
}
