import { NextResponse } from "next/server";
import sharp from "sharp";
import { cmsMedia } from "@/db/schema";
import { getDb } from "@/lib/db";
import { isAdmin, sameOrigin } from "@/lib/admin-auth";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!sameOrigin(request) || !await isAdmin()) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (Number(request.headers.get("content-length") || 0) > 4100000) return NextResponse.json({ error: "Image too large" }, { status: 413 });
  try {
    const file = (await request.formData()).get("file");
    if (!(file instanceof File) || file.size > 4000000 || !["image/jpeg", "image/png", "image/webp"].includes(file.type))
      return NextResponse.json({ error: "JPEG, PNG or WebP under 4 MB required" }, { status: 422 });
    const bytes = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 25000000 })
      .rotate().resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    const [row] = await getDb().insert(cmsMedia).values({ bytes }).returning({ id: cmsMedia.id });
    return NextResponse.json({ url: "/api/media/" + row.id }, { status: 201 });
  } catch { return NextResponse.json({ error: "Upload failed" }, { status: 422 }); }
}

