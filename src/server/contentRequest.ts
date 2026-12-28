import { z } from "zod";

import { ExaError } from "@/server/exa";

export const pageUrlSchema = z.url({ protocol: /^https?$/ }).max(2048);
export const querySchema = z.string().trim().min(1).max(500);

export async function respondWithContent(loadContent: () => Promise<string>) {
  try {
    return Response.json({ content: await loadContent() });
  } catch (error) {
    if (error instanceof ExaError) {
      return Response.json({ error: error.message }, { status: 502 });
    }
    if (error instanceof z.ZodError) {
      return Response.json({ error: "The request is not valid." }, { status: 400 });
    }
    throw error;
  }
}
