import { afterEach, expect, it, vi } from "vitest";

import { hostSchema, loadFavicon } from "@/server/favicon";

afterEach(() => vi.unstubAllGlobals());

const stubResponse = (response: () => Promise<Response>) =>
  vi.stubGlobal("fetch", vi.fn(response));

it("accepts host names only", () => {
  expect(hostSchema.safeParse("www.example.com").success).toBe(true);
  for (const host of ["", null, "https://example.com", "example.com/a", "a.com&sz=1"]) {
    expect(hostSchema.safeParse(host).success).toBe(false);
  }
});

it("returns the icon from Google", async () => {
  stubResponse(
    async () => new Response("icon", { headers: { "content-type": "image/png" } }),
  );
  expect((await loadFavicon("example.com")).type).toBe("image/png");
});

it("falls back to a globe when Google fails or sends something else", async () => {
  stubResponse(
    async () => new Response("<p>", { headers: { "content-type": "text/html" } }),
  );
  expect((await loadFavicon("example.com")).type).toBe("image/svg+xml");
  stubResponse(() => Promise.reject(new Error("offline")));
  expect((await loadFavicon("example.com")).type).toBe("image/svg+xml");
});
