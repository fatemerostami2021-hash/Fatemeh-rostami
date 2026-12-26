// Trusted Types "default" policy. Next.js/React only need two kinds of HTML string
// during client navigation: an empty <script> tag and our JSON-LD data. Everything else is blocked.
type TT = { createPolicy: (name: string, rules: { createHTML: (s: string) => string | null }) => unknown };
const tt = (window as unknown as { trustedTypes?: TT }).trustedTypes;

tt?.createPolicy("default", {
  createHTML(value) {
    if (value === "<script></script>") return value;
    if (value.startsWith('{"@context"') && !value.includes("<")) return value;
    return null;
  },
});

export {};
