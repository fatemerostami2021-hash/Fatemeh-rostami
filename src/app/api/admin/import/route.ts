import { NextResponse } from "next/server";
import { cmsEntries } from "@/db/schema";
import { getDb } from "@/lib/db";
import { isAdmin, sameOrigin } from "@/lib/admin-auth";
import { seedEntries } from "@/lib/cms-seed";

export async function POST(request: Request) {
  if (!sameOrigin(request) || !await isAdmin()) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  try {
    const rows = await getDb().insert(cmsEntries).values(seedEntries()).onConflictDoNothing().returning({ id: cmsEntries.id });
    return NextResponse.json({ imported: rows.length });
  } catch { return NextResponse.json({ error: "Database unavailable" }, { status: 503 }); }
}

