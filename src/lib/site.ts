export const APP_NAME = "Ai Search";

export const MAX_QUERY_LENGTH = 500;

export function searchPath(query: string) {
  return `/?${new URLSearchParams({ q: query })}`;
}
