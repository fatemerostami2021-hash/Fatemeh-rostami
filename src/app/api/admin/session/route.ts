import { NextResponse } from "next/server";
import { sql, eq } from "drizzle-orm";
import { adminAttempts } from "@/db/schema";
import { getDb } from "@/lib/db";
import { adminConfigured, adminCookie, createSession, privateKey, sameOrigin, verifyPassword } from "@/lib/admin-auth";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!adminConfigured() || !process.env.DATABASE_URL) return NextResponse.json({ error: "Admin is not configured" }, { status: 503 });
  if (Number(request.headers.get("content-length") || 0) > 1024) return NextResponse.json({ error: "Too large" }, { status: 413 });
  let password: unknown;
  try { const raw = await request.text(); if (raw.length > 1024) throw new Error(); password = JSON.parse(raw).password; }
  catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  try {
    const db = getDb();
    const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
      || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const key = privateKey("login:" + ip);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
    const [attempt] = await db.insert(adminAttempts).values({ key, hits: 1, expiresAt })
      .onConflictDoUpdate({ target: adminAttempts.key, set: {
        hits: sql`case when ${adminAttempts.expiresAt} <= now() then 1 else ${adminAttempts.hits} + 1 end`,
        expiresAt: sql`case when ${adminAttempts.expiresAt} <= now() then ${expiresAt} else ${adminAttempts.expiresAt} end`
      }}).returning();
    if (attempt.hits > 10) return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
    if (typeof password !== "string" || !await verifyPassword(password))
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    await db.delete(adminAttempts).where(eq(adminAttempts.key, key));
    const response = NextResponse.json({ ok: true });
    const { name, ...options } = adminCookie;
    response.cookies.set(name, createSession(), options);
    return response;
  } catch { return NextResponse.json({ error: "Database unavailable" }, { status: 503 }); }
}
export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const response = NextResponse.json({ ok: true });
  const { name, ...options } = adminCookie;
  response.cookies.set(name, "", { ...options, maxAge: 0 });
  return response;
}

