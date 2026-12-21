"use client";

import type { CSSProperties } from "react";

export function WaveLabel({ children }: { children: string }) {
  // Keep connected scripts together so their letter shapes remain intact.
  const parts = /^[\x00-\x7F]*$/.test(children)
    ? Array.from(children)
    : children.split(/(\s+)/);
  return <span className="wave-label">
    <span className="wave-label-reader">{children}</span>
    <span className="wave-label-visual" aria-hidden="true">
      {parts.map((part, i) => <span key={i} className={/\s/.test(part) ? "wave-space" : "wave-part"}
        style={{ "--wave-delay": (i * 24) + "ms", "--wave-direction": i % 2 ? "-1" : "1" } as CSSProperties}>{part}</span>)}
    </span>
  </span>;
}
