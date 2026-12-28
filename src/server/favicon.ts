import { z } from "zod";

const ICON_SIZE = 64;
const REQUEST_TIMEOUT_IN_MS = 5_000;
const ONE_HOUR_IN_SECONDS = 60 * 60;
const ONE_WEEK_IN_SECONDS = ONE_HOUR_IN_SECONDS * 24 * 7;
const RASTER_IMAGE = /^image\/(?:png|jpeg|gif|webp|x-icon|vnd\.microsoft\.icon)\b/;

const FALLBACK_ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#5b6a72" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></svg>';

export const hostSchema = z.hostname().max(253).toLowerCase();

export type Favicon = { body: BodyInit; type: string; maxAge: number };

const fallbackFavicon: Favicon = {
  body: FALLBACK_ICON,
  type: "image/svg+xml",
  maxAge: ONE_HOUR_IN_SECONDS,
};

export async function loadFavicon(host: string): Promise<Favicon> {
  const params = new URLSearchParams({ domain: host, sz: String(ICON_SIZE) });
  try {
    const response = await fetch(`https://www.google.com/s2/favicons?${params}`, {
      cache: "force-cache",
      next: { revalidate: ONE_WEEK_IN_SECONDS },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_IN_MS),
    });
    const type = response.headers.get("content-type") ?? "";
    if (!RASTER_IMAGE.test(type)) return fallbackFavicon;
    return {
      body: await response.arrayBuffer(),
      type,
      maxAge: response.ok ? ONE_WEEK_IN_SECONDS : ONE_HOUR_IN_SECONDS,
    };
  } catch {
    return fallbackFavicon;
  }
}
