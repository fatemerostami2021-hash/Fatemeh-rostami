import { NextResponse } from "next/server";
import { isAdmin, sameOrigin } from "@/lib/admin-auth";
import { getDb } from "@/lib/db";
import { cmsMedia } from "@/db/schema";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!sameOrigin(request) || !await isAdmin()) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (Number(request.headers.get("content-length") || 0) > 4100000) return NextResponse.json({ error: "حداکثر حجم ۴ مگابایت است." }, { status: 413 });
  try {
    const file = (await request.formData()).get("file");
    const types = ["audio/mpeg","audio/mp4","audio/wav","audio/ogg","audio/webm","audio/x-m4a","audio/x-wav","video/mp4","video/webm","video/quicktime"];
    if (!(file instanceof File) || !file.size || file.size > 4000000 || !types.includes(file.type))
      return NextResponse.json({ error: "فرمت یا حجم فایل قابل قبول نیست." }, { status: 422 });
    const bytes = Buffer.concat([Buffer.from(file.type + "\n"), Buffer.from(await file.arrayBuffer())]);
    const [row] = await getDb().insert(cmsMedia).values({ bytes }).returning({ id: cmsMedia.id });
    return NextResponse.json({ url: "/api/recordings/" + row.id }, { status: 201 });
  } catch { return NextResponse.json({ error: "بارگذاری ناموفق بود." }, { status: 422 }); }
}
