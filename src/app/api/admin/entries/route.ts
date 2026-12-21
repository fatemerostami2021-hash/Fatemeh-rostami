import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { cmsEntries } from "@/db/schema";
import { getDb } from "@/lib/db";
import { isAdmin, sameOrigin } from "@/lib/admin-auth";
import { entryInput } from "@/lib/cms-validation";
import { listCms } from "@/lib/cms";
import { posts } from "@/lib/posts";
import { sites } from "@/lib/sites";
import { seedEntries } from "@/lib/cms-seed";

export const runtime = "nodejs";
const denied = () => NextResponse.json({ error: "Forbidden" }, { status: 403 });
export async function GET() {
  if (!await isAdmin()) return denied();
  try { return NextResponse.json(await listCms(false), { headers: { "Cache-Control": "no-store" } }); }
  catch { return NextResponse.json({ error: "Database unavailable" }, { status: 503 }); }
}
async function save(request: Request, update: boolean) {
  if (!sameOrigin(request) || !await isAdmin()) return denied();
  if (Number(request.headers.get("content-length") || 0) > 1000000) return NextResponse.json({ error: "Too large" }, { status: 413 });
  let body: unknown;
  try { const raw = await request.text(); if (raw.length > 1000000) throw new Error(); body = JSON.parse(raw); }
  catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  const parsed = entryInput.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "فیلدهای هر دو زبان، دسته و نشانی را بررسی کنید." }, { status: 422 });
  const value = parsed.data;
  if (!update && ((value.type === "article" && posts.some(p => p.slug === value.slug)) ||
      (value.type === "project" && (value.slug === "seo" || sites.some(s => s.id === value.slug)))))
    return NextResponse.json({ error: "این نشانی قبلاً استفاده شده است." }, { status: 409 });
  const id = new URL(request.url).searchParams.get("id");
  if (update && !z.string().uuid().safeParse(id).success) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  try {
    const db = getDb();
    if (update) {
      const [existing] = await db.select().from(cmsEntries).where(eq(cmsEntries.id, id!)).limit(1);
      if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
      if (existing.slug !== value.slug || existing.type !== value.type)
        return NextResponse.json({ error: "نوع و نشانی محتوای موجود قابل تغییر نیست." }, { status: 409 });
    }
    const [row] = update
      ? await db.update(cmsEntries).set({ ...value, updatedAt: new Date() }).where(eq(cmsEntries.id, id!)).returning()
      : await db.insert(cmsEntries).values(value).returning();
    if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ id: row.id });
  } catch (e) {
    if ((e as { code?: string }).code === "23505") return NextResponse.json({ error: "این نشانی تکراری است." }, { status: 409 });
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
export const POST = (request: Request) => save(request, false);
export const PUT = (request: Request) => save(request, true);
export async function DELETE(request: Request) {
  if (!sameOrigin(request) || !await isAdmin()) return denied();
  const id = new URL(request.url).searchParams.get("id");
  if (!z.string().uuid().safeParse(id).success) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  try {
    const db = getDb();
    const [entry] = await db.select().from(cmsEntries).where(eq(cmsEntries.id, id!)).limit(1);
    if (!entry) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (seedEntries().some(s => s.type === entry.type && s.slug === entry.slug))
      await db.update(cmsEntries).set({ published: false, updatedAt: new Date() }).where(eq(cmsEntries.id, id!));
    else await db.delete(cmsEntries).where(eq(cmsEntries.id, id!));
    return NextResponse.json({ ok: true });
  }
  catch { return NextResponse.json({ error: "Database unavailable" }, { status: 503 }); }
}


