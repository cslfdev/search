import { z } from "zod";

const contentSchema = z.object({ content: z.string() });
const errorSchema = z.object({ error: z.string() });

async function fetchContent(path: string, params: Record<string, string>) {
  const response = await fetch(`${path}?${new URLSearchParams(params)}`);
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const failure = errorSchema.safeParse(body);
    throw new Error(failure.success ? failure.data.error : "Loading failed. Try again.");
  }
  return contentSchema.parse(body).content;
}

export const fetchSummary = (url: string, query: string) =>
  fetchContent("/api/summary", { url, query });
