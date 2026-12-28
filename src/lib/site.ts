export const APP_NAME = "Ai Search";

export const MAX_QUERY_LENGTH = 500;

export const PENS = ["pink", "aqua", "yellow", "green", "orange"] as const;

export type Pen = (typeof PENS)[number];

export function penAt(index: number): Pen {
  return PENS[index % PENS.length]!;
}

export function searchPath(query: string) {
  return `/?${new URLSearchParams({ q: query })}`;
}
