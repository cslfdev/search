import { expect, it } from "vitest";

import { penAt, searchPath } from "@/lib/site";

it("gives neighboring results different pens", () => {
  const pens = Array.from({ length: 8 }, (_, index) => penAt(index));
  pens.slice(1).forEach((pen, index) => expect(pen).not.toBe(pens[index]));
});

it("escapes special characters in search links", () => {
  expect(searchPath("C++ & C#")).toBe("/?q=C%2B%2B+%26+C%23");
});
