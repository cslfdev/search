import type { NextRequest } from "next/server";

import { pageUrlSchema, querySchema, respondWithContent } from "@/server/contentRequest";
import { summarizePage } from "@/server/exa";

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  return respondWithContent(async () =>
    summarizePage(
      pageUrlSchema.parse(searchParams.get("url")),
      querySchema.parse(searchParams.get("query")),
    ),
  );
}
