import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@/db/schema";

declare global {
  var portfolioPool: Pool | undefined;
  var portfolioDb: ReturnType<typeof drizzle<typeof schema>> | undefined;
}

export function getDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is required to save contact requests.");

  const local = ["localhost", "127.0.0.1", "[::1]"].includes(new URL(connectionString).hostname);
  const pool = globalThis.portfolioPool ?? new Pool({
    connectionString,
    max: 8,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    ssl: process.env.NODE_ENV === "production" && !local ? { rejectUnauthorized: true } : undefined,
  });

  if (process.env.NODE_ENV !== "production") globalThis.portfolioPool = pool;
  globalThis.portfolioDb ??= drizzle(pool, { schema });
  return globalThis.portfolioDb;
}
