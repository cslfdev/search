import { lettersAndDigits } from "@/lib/text";

const monthAndYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatSite(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

const TITLE_SEPARATOR = /\s+[|\u2022\u00b7\u2013\u2014-]\s+/g;

function namesSite(text: string, url: string) {
  const name = lettersAndDigits(text);
  const labels = formatSite(url).split(".").slice(0, -1).map(lettersAndDigits);
  return (
    name.length >= 3 &&
    labels.some(
      (label) => label.startsWith(name) || (label.length >= 3 && name.startsWith(label)),
    )
  );
}

export function cleanTitle(title: string, url: string) {
  const text = title.replace(/\s+/g, " ").trim();
  for (const separator of text.matchAll(TITLE_SEPARATOR)) {
    const rest = text.slice(separator.index + separator[0].length);
    const [nextPart = ""] = rest.split(TITLE_SEPARATOR);
    if (namesSite(nextPart, url)) return text.slice(0, separator.index);
  }
  return text;
}

export function faviconPath(url: string) {
  return `/api/favicon?${new URLSearchParams({ host: new URL(url).hostname })}`;
}

export function formatPublishedDate(date?: string) {
  if (!date) return undefined;
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? undefined : monthAndYear.format(parsed);
}
