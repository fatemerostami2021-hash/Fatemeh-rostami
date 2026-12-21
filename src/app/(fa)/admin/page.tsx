import type { Metadata } from "next";
import { isAdmin } from "@/lib/admin-auth";
import { listCms } from "@/lib/cms";
import { AdminPanel } from "@/components/admin-panel";

export const metadata: Metadata = { title: "پنل مدیریت", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default async function AdminPage() {
  const authenticated = await isAdmin();
  let entries: Awaited<ReturnType<typeof listCms>> = [];
  let unavailable = false;
  if (authenticated) {
    try { entries = await listCms(false); } catch { unavailable = true; }
  }
  return <main className="pf admin-shell" dir="rtl"><AdminPanel key={authenticated ? "admin" : "login"} authenticated={authenticated} initial={entries} unavailable={unavailable}/></main>;
}


