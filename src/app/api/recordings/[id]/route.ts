import { getDb } from "@/lib/db";
import { cmsMedia } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response(null, { status: 404 });
  const [row] = await getDb().select({ bytes: cmsMedia.bytes }).from(cmsMedia).where(eq(cmsMedia.id, id));
  if (!row) return new Response(null, { status: 404 });
  const bytes = Buffer.from(row.bytes), newline = bytes.indexOf(10);
  const type = bytes.subarray(0, newline).toString();
  if (newline < 0 || !/^(audio\/(mpeg|mp4|wav|ogg|webm|x-m4a|x-wav)|video\/(mp4|webm|quicktime))$/.test(type)) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(bytes.subarray(newline + 1)), { headers: { "Content-Type": type, "Cache-Control": "public, max-age=3600" } });
}
