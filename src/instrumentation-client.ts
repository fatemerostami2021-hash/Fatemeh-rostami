// Trusted Types "default" policy. Next.js/React only need two kinds of HTML string
// during client navigation: an empty <script> tag and our JSON-LD data. Everything else is blocked.
type TT = { createPolicy: (name: string, rules: { createHTML: (s: string) => string | null; createScriptURL: (s: string) => string | null }) => unknown };
const tt = (window as unknown as { trustedTypes?: TT }).trustedTypes;

tt?.createPolicy("default", {
  createScriptURL: (url) => (url === "/sw.js" || /^https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-[A-Z0-9]+$/.test(url) ? url : null),
  createHTML(value) {
    if (value === "<script></script>") return value;
    if (value.startsWith('{"@context"') && !value.includes("<")) return value;
    return null;
  },
});

// Keep the install event until the React button is ready, then register the service worker.
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  (window as unknown as { installEvent?: Event }).installEvent = event;
  window.dispatchEvent(new Event("install-ready"));
});
if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
  window.addEventListener("load", () => { navigator.serviceWorker.register("/sw.js").catch(() => {}); });
}

export {};
