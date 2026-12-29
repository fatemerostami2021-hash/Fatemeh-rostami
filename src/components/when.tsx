export function When({ iso, locale }: { iso?: string; locale: "fa" | "en" }) {
  if (!iso) return null;
  return <time className="when" dateTime={iso}>{new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Tehran" }).format(new Date(iso))}</time>;
}
