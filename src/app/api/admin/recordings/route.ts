import { NextResponse } from "next/server";
import { inArray, sql } from "drizzle-orm";
import { isAdmin, sameOrigin } from "@/lib/admin-auth";
import { getDb } from "@/lib/db";
import { cmsMedia } from "@/db/schema";
import { CHUNK, MAX_MEDIA, mediaTypes } from "@/lib/media";

export const runtime = "nodejs";
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

// A file arrives as small parts (multipart "part"), then one JSON call joins them into a manifest row.
export async function POST(request: Request) {
  if (!sameOrigin(request) || !await isAdmin()) return fail("Forbidden", 403);
  try {
    const db = getDb();
    if (request.headers.get("content-type")?.includes("application/json")) {
      const { type, size, ids } = await request.json();
      if (!mediaTypes.includes(type) || !Number.isInteger(size) || size < 1 || size > MAX_MEDIA || !Array.isArray(ids) || ids.length !== Math.ceil(size / CHUNK) || !ids.every((i) => /^[0-9a-f-]{36}$/.test(i)))
        return fail("اطلاعات فایل نادرست است.", 422);
      const [check] = await db.select({ total: sql<number>`coalesce(sum(length(${cmsMedia.bytes})),0)::int` }).from(cmsMedia).where(inArray(cmsMedia.id, ids));
      if (check.total !== size) return fail("بعضی تکه‌ها نرسیده‌اند. دوباره تلاش کنید.", 409);
      const [row] = await db.insert(cmsMedia).values({ bytes: Buffer.from("manifest\n" + JSON.stringify({ type, size, chunk: CHUNK, ids })) }).returning({ id: cmsMedia.id });
      return NextResponse.json({ url: "/api/recordings/" + row.id }, { status: 201 });
    }
    const part = (await request.formData()).get("part");
    if (!(part instanceof File) || !part.size || part.size > CHUNK) return fail("تکه‌ی فایل نادرست است.", 422);
    const [row] = await db.insert(cmsMedia).values({ bytes: Buffer.from(await part.arrayBuffer()) }).returning({ id: cmsMedia.id });
    return NextResponse.json({ id: row.id }, { status: 201 });
  } catch { return fail("بارگذاری ناموفق بود.", 500); }
}
