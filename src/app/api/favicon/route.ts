import type { NextRequest } from "next/server";

import { hostSchema, loadFavicon } from "@/server/favicon";

export async function GET(request: NextRequest) {
  const host = hostSchema.safeParse(request.nextUrl.searchParams.get("host"));
  if (!host.success) {
    return Response.json({ error: "The host is not valid." }, { status: 400 });
  }

  const { body, type, maxAge } = await loadFavicon(host.data);
  return new Response(body, {
    headers: {
      "content-type": type,
      "cache-control": `public, max-age=${maxAge}`,
      "x-content-type-options": "nosniff",
    },
  });
}
