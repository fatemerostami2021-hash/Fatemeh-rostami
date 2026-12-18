const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error("Set TELEGRAM_BOT_TOKEN in your local .env.local first.");
  process.exit(1);
}
try {
  const response = await fetch("https://api.telegram.org/bot" + token + "/getUpdates", {
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok || !result.ok) {
    console.error("Could not read updates. Check the token and whether the bot already uses a webhook.");
    process.exit(1);
  }
  const ids = new Set(result.result.map(update => update.message?.chat)
    .filter(chat => chat?.type === "private").map(chat => chat.id));
  if (!ids.size) console.log("No private chat found. Send /start to your bot, then run this again.");
  else console.log("Private chat IDs:", [...ids].join(", "));
} catch {
  console.error("Could not reach Telegram. Check your connection.");
  process.exit(1);
}
