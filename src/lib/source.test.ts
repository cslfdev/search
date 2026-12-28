import { expect, it } from "vitest";

import { formatPublishedDate, formatSite } from "@/lib/source";

it("shows the site without www", () => {
  expect(formatSite("https://www.example.com/a?b=c")).toBe("example.com");
});

it("shows month and year, and skips unusable dates", () => {
  expect(formatPublishedDate("2026-06-01T00:00:00.000Z")).toBe("Jun 2026");
  expect(formatPublishedDate("soon")).toBeUndefined();
  expect(formatPublishedDate()).toBeUndefined();
});
