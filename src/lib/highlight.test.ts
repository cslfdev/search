import { expect, it } from "vitest";

import { highlightCode } from "@/lib/highlight";

it("colors code and escapes HTML", async () => {
  const html = await highlightCode('const tag = "<script>";', "js");
  expect(html).toMatch(/<span style="color:#/);
  expect(html).not.toContain("<script>");
});

it("colors code with a missing or unknown language", async () => {
  expect(await highlightCode("const a = 1;")).toContain("<span style");
  expect(await highlightCode("const a = 1;", "no-such-language")).toContain(
    "<span style",
  );
});
