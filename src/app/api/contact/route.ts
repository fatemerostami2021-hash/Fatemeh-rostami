import { z } from "zod";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { contactRequests } from "@/db/schema";

export const runtime = "nodejs";

const payloadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(320),
  message: z.string().trim().min(10).max(5000),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 });
  }

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "نام، ایمیل معتبر و پیام کامل را وارد کنید." }, { status: 422 });
  }

  try {
    await getDb().insert(contactRequests).values({
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Contact request could not be saved", error);
    return NextResponse.json({ error: "ثبت پیام انجام نشد. کمی بعد دوباره تلاش کنید." }, { status: 503 });
  }
}
