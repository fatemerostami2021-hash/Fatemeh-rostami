import { z } from "zod";
import { NextResponse } from "next/server";
import { formatContactMessage, whatsappContactUrl, gmailContactUrl } from "@/lib/contact-message";
import { getDb } from "@/lib/db";
import { contactRequests } from "@/db/schema";

export const runtime = "nodejs";

const payloadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(320),
  message: z.string().trim().min(10).max(5000),
  locale: z.enum(["fa", "en"]).default("fa"),
  channel: z.enum(["telegram", "whatsapp", "gmail"]).default("telegram"),
});

// Telegram limits each message to 4096 characters. Keep surrogate pairs intact.
function splitMessage(text: string) {
  const parts: string[] = [];
  let part = "";
  for (const char of text) {
    if (part.length + char.length > 3800) { parts.push(part); part = ""; }
    part += char;
  }
  if (part) parts.push(part);
  return parts;
}

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid contact details" }, { status: 422 });
  const { name, email, message, locale, channel } = parsed.data;
  const data = { name, email, message };

  if (channel === "gmail") {
    return NextResponse.json({ delivery: "gmail", url: gmailContactUrl(data, locale) });
  }
  if (channel === "whatsapp") {
    return NextResponse.json({ delivery: "whatsapp", url: whatsappContactUrl(data, locale) });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return NextResponse.json({ error: "Telegram is not configured", whatsappUrl: whatsappContactUrl(data, locale) }, { status: 503 });
  }

  try {
    for (const text of splitMessage(formatContactMessage(data, locale))) {
      const response = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      });
      const result: { ok?: boolean } = await response.json();
      if (!response.ok || !result.ok) throw new Error("Delivery failed");
    }
  } catch {
    // Network errors may contain the bot URL. Never log the exception or token.
    return NextResponse.json({ error: "Telegram delivery failed", whatsappUrl: whatsappContactUrl(data, locale) }, { status: 502 });
  }

  if (process.env.DATABASE_URL) {
    try { await getDb().insert(contactRequests).values(data); }
    catch { console.error("Contact message delivered, but database recording failed."); }
  }
  return NextResponse.json({ delivery: "telegram" }, { status: 201 });
}
