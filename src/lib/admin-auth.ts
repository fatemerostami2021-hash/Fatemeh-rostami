import "server-only";
import { createHmac, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";

const scrypt = promisify(scryptCallback);
const cookieName = "portfolio_admin";
export function adminConfigured() {
  return !!process.env.ADMIN_PASSWORD_HASH?.startsWith("scrypt:") && (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32;
}
export async function verifyPassword(password: string) {
  if (!adminConfigured() || password.length > 256) return false;
  const [, salt, hash] = process.env.ADMIN_PASSWORD_HASH!.split(":");
  if (!salt || !hash || !/^[a-f0-9]{128}$/i.test(hash)) return false;
  const actual = await scrypt(password, salt, 64) as Buffer;
  return timingSafeEqual(actual, Buffer.from(hash, "hex"));
}
function sign(value: string) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET! + ":" + process.env.ADMIN_PASSWORD_HASH).update(value).digest("base64url");
}
export function createSession() {
  const value = String(Date.now() + 8 * 60 * 60 * 1000) + "." + randomBytes(16).toString("hex");
  return value + "." + sign(value);
}
export function validSession(token?: string) {
  if (!adminConfigured() || !token) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || !/^\d+$/.test(parts[0]) || Number(parts[0]) < Date.now()) return false;
  const expected = Buffer.from(sign(parts[0] + "." + parts[1]));
  const given = Buffer.from(parts[2]);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
export async function isAdmin() {
  return validSession((await cookies()).get(cookieName)?.value);
}
export const adminCookie = { name: cookieName, httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const, path: "/", maxAge: 8 * 60 * 60 };
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const host = request.headers.get("host");
    return !!host && new URL(origin).host === host && ["http:", "https:"].includes(new URL(origin).protocol);
  } catch { return false; }
}
export function privateKey(value: string) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET!).update(value).digest("hex");
}

