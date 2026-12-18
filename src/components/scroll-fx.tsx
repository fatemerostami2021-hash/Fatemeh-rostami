"use client";

// Keep the heading text in its natural reading order in both languages.
export function Words({ text }: { text: string }) {
  return <>{text.split(" ").map((word, i) => <span key={i}><span className="word">{word}</span>{" "}</span>)}</>;
}

// Decorative, lightweight line animation. Content remains visible before hydration.
export function ScrollFX() {
  return <svg className="services-line-art" viewBox="0 0 280 150" fill="none" aria-hidden="true">
    <g className="services-line-base">
      <path d="M8 100 C58 100 59 30 112 30 S170 108 220 65 S250 40 272 40" />
      <path d="M8 113 C58 113 59 43 112 43 S170 121 220 78 S250 53 272 53" />
      <path d="M8 126 C58 126 59 56 112 56 S170 134 220 91 S250 66 272 66" />
      <path d="M8 139 C58 139 59 69 112 69 S170 147 220 104 S250 79 272 79" />
    </g>
    <path className="services-line-signal" d="M8 100 C58 100 59 30 112 30 S170 108 220 65 S250 40 272 40" />
    <g className="services-line-nodes"><circle cx="8" cy="100" r="4"/><circle cx="112" cy="30" r="4"/><circle cx="272" cy="40" r="4"/></g>
  </svg>;
}
