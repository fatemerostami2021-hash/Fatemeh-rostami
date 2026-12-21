import { eq } from "drizzle-orm";
import { z } from "zod";
import { cmsMedia } from "@/db/schema";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) return new Response(null, { status: 404 });
  try {
    const [row] = await getDb().select().from(cmsMedia).where(eq(cmsMedia.id, id)).limit(1);
    if (!row) return new Response(null, { status: 404 });
    return new Response(new Uint8Array(row.bytes), { headers: {
      "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff"
    } });
  } catch { return new Response(null, { status: 503 }); }
}

