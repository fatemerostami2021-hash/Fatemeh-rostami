const fs = require("node:fs");
const path = require("node:path");
const { randomBytes, scryptSync } = require("node:crypto");
const file = path.resolve(".env.local");
const current = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
if (/^ADMIN_(PASSWORD_HASH|SESSION_SECRET)=/m.test(current)) {
  console.error("Admin settings already exist in .env.local. No changes made.");
  process.exit(1);
}
if (!process.argv.includes("--generate")) {
  console.error("Use --generate to create a random local admin password and session secret.");
  process.exit(1);
}
const password = randomBytes(24).toString("base64url");
const salt = randomBytes(16).toString("hex");
const hash = scryptSync(password, salt, 64).toString("hex");
const secret = randomBytes(48).toString("base64url");
fs.appendFileSync(file, "\nADMIN_PASSWORD_HASH=scrypt:" + salt + ":" + hash + "\nADMIN_SESSION_SECRET=" + secret + "\n");
console.log("Local admin password (save it securely): " + password);
console.log("Admin hash and session secret saved in .env.local.");

