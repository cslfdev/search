const monthAndYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatSite(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

export function formatPublishedDate(date?: string) {
  if (!date) return undefined;
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? undefined : monthAndYear.format(parsed);
}
