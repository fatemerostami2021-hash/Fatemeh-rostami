import { defineConfig } from "drizzle-kit";
import { readFileSync } from "node:fs";

const envFile = readFileSync(".env.local", "utf8");
const databaseUrl = envFile.match(/^DATABASE_URL=(.*)$/m)?.[1]?.trim();
if (!databaseUrl) throw new Error("DATABASE_URL is missing from .env.local");

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: databaseUrl },
  strict: true,
});
