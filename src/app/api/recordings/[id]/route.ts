import { getDb } from "@/lib/db";
import { cmsMedia } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response(null, { status: 404 });
  const [row] = await getDb().select({ bytes: cmsMedia.bytes }).from(cmsMedia).where(eq(cmsMedia.id, id));
  if (!row) return new Response(null, { status: 404 });
  const bytes = Buffer.from(row.bytes), newline = bytes.indexOf(10);
  if (bytes.subarray(0, newline).toString() === "manifest") return chunked(request, JSON.parse(bytes.subarray(newline + 1).toString()));
  const type = bytes.subarray(0, newline).toString();
  if (newline < 0 || !/^(audio\/(mpeg|mp4|wav|ogg|webm|x-m4a|x-wav)|video\/(mp4|webm|quicktime))$/.test(type)) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(bytes.subarray(newline + 1)), { headers: { "Content-Type": type, "Cache-Control": "public, max-age=3600" } });
}

type Manifest = { type: string; size: number; chunk: number; ids: string[] };
const part = async (id: string) => new Uint8Array((await getDb().select({ bytes: cmsMedia.bytes }).from(cmsMedia).where(eq(cmsMedia.id, id)))[0].bytes);

// Range requests read only one part, so playback starts at once and seeking works.
async function chunked(request: Request, m: Manifest) {
  const headers: Record<string, string> = { "Content-Type": m.type, "Accept-Ranges": "bytes", "Cache-Control": "public, max-age=3600" };
  const range = /bytes=(\d*)-(\d*)/.exec(request.headers.get("range") || "");
  if (range) {
    const start = range[1] ? Number(range[1]) : Math.max(0, m.size - Number(range[2]));
    if (start >= m.size) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${m.size}` } });
    const index = Math.floor(start / m.chunk), offset = index * m.chunk;
    const wanted = range[1] && range[2] ? Number(range[2]) : m.size - 1;
    const end = Math.min(wanted, offset + m.chunk - 1, m.size - 1);
    const data = (await part(m.ids[index])).subarray(start - offset, end - offset + 1);
    return new Response(data as BodyInit, { status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${m.size}`, "Content-Length": String(data.length) } });
  }
  let i = 0;
  const stream = new ReadableStream({ async pull(c) { if (i < m.ids.length) c.enqueue(await part(m.ids[i++])); else c.close(); } });
  return new Response(stream, { headers });
}
