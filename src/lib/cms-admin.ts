import "server-only";
import { listCms } from "@/lib/cms";
import { seedEntries } from "@/lib/cms-seed";
import type { CmsEntry } from "@/lib/cms-types";

/** Database rows plus code-defined content not yet edited (id ""). Nothing is written until saved. */
export async function listAdminEntries(): Promise<CmsEntry[]> {
  const rows = await listCms(false);
  const saved = new Set(rows.map(e => e.type + ":" + e.slug));
  return [...rows, ...seedEntries().filter(e => !saved.has(e.type + ":" + e.slug)).map(e => ({ ...e, id: "", updatedAt: "" }))];
}
