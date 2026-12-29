import type { Metadata } from "next";
import { isAdmin } from "@/lib/admin-auth";
import { listAdminEntries } from "@/lib/cms-admin";
import { desc } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { contactRequests } from "@/db/schema";
import { AdminPanel } from "@/components/admin-panel";

export const metadata: Metadata = { title: "پنل مدیریت", robots: { index: false, follow: false }, alternates: {} };
export const dynamic = "force-dynamic";
export default async function AdminPage() {
  const authenticated = await isAdmin();
  let entries: Awaited<ReturnType<typeof listAdminEntries>> = [];
  let unavailable = false;
  let messages: (typeof contactRequests.$inferSelect)[] = [];
  if (authenticated) {
    try { entries = await listAdminEntries(); } catch { unavailable = true; }
    try { messages = await getDb().select().from(contactRequests).orderBy(desc(contactRequests.createdAt)).limit(50); } catch { unavailable = true; }
  }
  return <main className="pf admin-shell" dir="rtl"><AdminPanel key={authenticated ? "admin" : "login"} authenticated={authenticated} initial={entries} unavailable={unavailable} messages={messages.map(m => ({ id: m.id, name: m.name, email: m.email, message: m.message, date: m.createdAt.toISOString().slice(0, 10) }))}/></main>;
}


