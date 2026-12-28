import { z } from "zod";

import { cleanTitle } from "@/lib/source";
import { config } from "@/server/config";
import { CONTENTS_PATH, SEARCH_PATH, searchRequest } from "@/server/exaRequests";
import { pictureSchema } from "@/server/picture";
import { hasUsefulContent, removeRepeatedTitle } from "@/server/resultContent";

const ONE_DAY_IN_SECONDS = 60 * 60 * 24;
const REQUEST_TIMEOUT_IN_MS = 30_000;

const searchResultSchema = z.object({
  url: z.url({ protocol: /^https?$/ }),
  title: z.string().nullish(),
  publishedDate: z.string().nullish(),
  text: z.string().nullish(),
  image: pictureSchema,
});

const searchResponseSchema = z.object({ results: z.array(searchResultSchema) });

const contentsResponseSchema = z.object({
  results: z.array(z.object({ summary: z.string().nullish() })),
});

export type SearchResult = {
  url: string;
  title: string;
  publishedDate?: string;
  pictureUrl?: string;
  pageText: string;
};

export class ExaError extends Error {
  override name = "ExaError";
}

function describeFailure(status: number) {
  switch (status) {
    case 401:
    case 403:
      return "Exa rejected the API key. Check EXA_KEY in the .env file.";
    case 402:
      return "The Exa credits are used up. Add credits in the Exa dashboard.";
    case 429:
      return "Too many requests at once. Wait a few seconds and try again.";
    default:
      return `Exa could not complete the request (status ${status}). Try again.`;
  }
}

async function callExa<Schema extends z.ZodType>(
  path: string,
  body: object,
  schema: Schema,
): Promise<z.infer<Schema>> {
  let response: Response;
  try {
    response = await fetch(`https://api.exa.ai${path}`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": config.EXA_KEY },
      body: JSON.stringify(body),
      cache: "force-cache",
      next: { revalidate: ONE_DAY_IN_SECONDS },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_IN_MS),
    });
  } catch (cause) {
    throw new ExaError("Exa could not be reached. Check the connection and try again.", {
      cause,
    });
  }

  if (!response.ok) throw new ExaError(describeFailure(response.status));

  const parsed = schema.safeParse(await response.json());
  if (!parsed.success) {
    throw new ExaError("Exa sent an unexpected response. Try again.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

export async function searchWeb(query: string): Promise<SearchResult[]> {
  const { results } = await callExa(
    SEARCH_PATH,
    searchRequest(query),
    searchResponseSchema,
  );

  return results
    .map((result) => {
      const fullTitle = (result.title ?? "").replace(/\s+/g, " ").trim();
      const title = cleanTitle(fullTitle, result.url) || result.url;
      return {
        url: result.url,
        title,
        publishedDate: result.publishedDate ?? undefined,
        pictureUrl: result.image,
        pageText: removeRepeatedTitle(result.text ?? "", fullTitle),
      };
    })
    .filter(({ pageText }) => hasUsefulContent(pageText));
}

export async function summarizePage(url: string, query: string) {
  const instructions = [
    `Answer this search using only the page: "${query}".`,
    "Start with the answer, and keep exact steps, numbers and names.",
    "Write plain sentences without markdown.",
    "If the page does not contain an answer, say so in one sentence.",
  ].join(" ");

  const { results } = await callExa(
    CONTENTS_PATH,
    { urls: [url], summary: { query: instructions } },
    contentsResponseSchema,
  );
  const summary = results[0]?.summary?.trim();
  if (!summary) throw new ExaError("Exa could not summarize this page.");
  return summary;
}
