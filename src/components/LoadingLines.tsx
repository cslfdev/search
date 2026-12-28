import type { CSSProperties } from "react";

const LINE_WIDTHS = ["100%", "92%", "97%", "58%"];

export function LoadingLines() {
  return (
    <div aria-hidden className="loading-lines">
      {LINE_WIDTHS.map((width, index) => (
        <span
          key={width}
          className="loading-line"
          style={{ width, "--line": index } as CSSProperties}
        />
      ))}
    </div>
  );
}
