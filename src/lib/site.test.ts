import { expect, it } from "vitest";

import { searchPath } from "@/lib/site";

it("escapes special characters in search links", () => {
  expect(searchPath("C++ & C#")).toBe("/?q=C%2B%2B+%26+C%23");
});
