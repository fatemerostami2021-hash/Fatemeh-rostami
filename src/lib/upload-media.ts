import { CHUNK, MAX_MEDIA } from "./media";

// Sends a large file in parts and returns its address.
export async function uploadMedia(file: File, progress: (percent: number) => void): Promise<string> {
  if (file.size > MAX_MEDIA) throw new Error("حداکثر حجم ۶۰ مگابایت است.");
  const post = async (init: RequestInit) => {
    const response = await fetch("/api/admin/recordings", { method: "POST", ...init });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "بارگذاری ناموفق بود.");
    return result;
  };
  const ids: string[] = [], total = Math.ceil(file.size / CHUNK);
  for (let i = 0; i < total; i++) {
    const form = new FormData(); form.set("part", file.slice(i * CHUNK, (i + 1) * CHUNK), "part");
    ids.push((await post({ body: form }).catch(() => post({ body: form }))).id);
    progress(Math.round(((i + 1) / total) * 100));
  }
  return (await post({ headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: file.type, size: file.size, ids }) })).url;
}
