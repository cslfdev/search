export const APP_NAME = "Ai Search";

export function searchPath(query: string) {
  return `/?${new URLSearchParams({ q: query })}`;
}
